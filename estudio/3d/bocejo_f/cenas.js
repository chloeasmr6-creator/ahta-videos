/* Short do bocejo, nascido na vertical: peças comuns */
const gente=(p,o={})=>pessoa(p,{fase:.9,...o});
const emis=(c,e=.4,o={})=>{const m=M(c,.45,.1,{emissive:c,emissiveIntensity:e,...o});m.userData.f=1;return m};
const pop=(o,v)=>o.scale.setScalar(Math.max(v,.0001));
const rosto=(g,r,o={})=>{const X={ol:[]};for(const k of[-1,1]){const e=gr(g,k*r*.3,r*.1,r*.9);add(e,bo(r*.15,16,12),M('#fff',.3),0,0,0,{s:[1,1.25,.5]});X.ol.push(add(e,bo(r*.078,12,10),M('#1a0f0a',.2),0,0,r*.06))}X.b=add(g,ro(r*.17,r*.035,PI),M(o.boca||'#4a1c14',.6),0,-r*.17,r*.93,{rz:PI});X.pisca=t=>{const k=(t%2.9)<.12?.1:1;X.ol.forEach(o=>o.scale.y=k)};return X};
const estrelas=(p,n=160,R0=60)=>{const m=new T.InstancedMesh(bo(.09,6,5),LUZ('#dfe8ff'),n),q=new T.Matrix4;for(let i=0;i<n;i++){const a=hs(i,21)*6.283,h=(hs(i,22)-.35)*1.3,k=.4+hs(i,23)*1.5;q.makeScale(k,k,k);q.setPosition(Math.cos(a)*R0,h*R0*.75,Math.sin(a)*R0);m.setMatrixAt(i,q)}m.frustumCulled=false;p.add(m);return m};
const sobe=(S,h=0,v=0)=>{const d=VERT?v:h;S.k=S.k.map(([u,p,a,...r])=>[u,[p[0],p[1]-d,p[2]],[a[0],a[1]-d,a[2]],...r])};
const relogio=(p,x,y,z,s=1,o={})=>{const g=gr(p,x,y,z);g.scale.setScalar(s);const cor=o.cor||PET;add(g,cy(1.2,1.2,.34,56),M(cor,.35,.12),0,0,0,{rx:PI/2});add(g,ro(1.13,.1,PI*2,56),M(cor,.3,.2),0,0,.16);const f=add(g,new T.CircleGeometry(1.06,56),M('#fffaf0',.55,0,{emissive:'#fffaf0',emissiveIntensity:.14}),0,0,.18);f.material.userData.f=1;for(let i=0;i<12;i++){const a=i*PI/6,b=i%3==0;add(g,bx(b?.1:.05,b?.24:.13,.03,.01),M(INK,.6),Math.sin(a)*.89,Math.cos(a)*.89,.2,{rz:-a})}
 const pt=(w,l,c,zz)=>{const q=gr(g,0,0,zz);add(q,bx(w,l,.05,.02),M(c,.5),0,l/2-.1,0);return q},ph=pt(.12,.62,INK,.23),pm=pt(.085,.88,INK,.27),ps=pt(.04,.95,VM,.31);add(g,cy(.1,.1,.12,20),M(VM,.4),0,0,.3,{rx:PI/2});const X={g,ph,pm,ps,h(h,m){ph.rotation.z=-(h/12)*PI*2;pm.rotation.z=-(m/60)*PI*2},seg(v){ps.rotation.z=-v*PI*2}};
 if(o.rosto){X.ol=[-1,1].map(k=>{const e=gr(g,k*.36,.3,.34);add(e,bo(.2,18,14),M('#fff',.3),0,0,0,{s:[1,1.2,.4]});return add(e,bo(.1,14,12),M('#1a0f0a',.2),0,0,.07,{s:[1,1.1,.4]})});add(g,ro(.22,.035,PI),M('#5a2410',.6),0,-.32,.34,{rz:PI})}
 if(o.asas){const m=M('#ffffff',.7,0,{emissive:'#fff',emissiveIntensity:.12});X.as=[-1,1].map(k=>{const q=gr(g,k*1.12,.15,-.05);for(let i=0;i<4;i++)add(q,bo(.42,18,12),m,k*(.38+i*.3),.34-i*.16+(i==0?-.12:0),-.02*i,{s:[1.15-.1*i,.42-.04*i,.16],rz:k*(.55-i*.22)});return q});X.asa=t=>X.as.forEach((q,i)=>{const k=i?1:-1;q.rotation.z=k*Math.sin(t*9)*.38;q.rotation.y=-k*Math.sin(t*9+.6)*.25})}
 if(o.pe){for(const k of[-1,1]){add(g,bo(.36,20,14),M('#e8b64c',.3,.6),k*.72,1.2,0,{s:[1,.75,1],rz:-k*.6});add(g,cap(.08,.28,8,12),M(ESC,.5),k*.72,-1.2,0,{rz:k*.5})}}X.h(10,10);X.seg(0);return X};
const ruasT=(quad=0)=>pin(quad?1024:512,1024,(x,w,h)=>{x.fillStyle='#f1ead9';x.fillRect(0,0,w,h);const K=['#e4dbc4','#eadfc9','#dfd6bf'];for(let i=0;i<Math.ceil(w/128);i++)for(let j=0;j<8;j++){x.fillStyle=(i*5+j*3)%11==4?'#a9d58a':K[(i*2+j)%3];x.beginPath();x.roundRect(i*128+17,j*128+17,94,94,10);x.fill();if((i*5+j*3)%11!=4){x.fillStyle='rgba(150,130,95,.28)';for(let k=0;k<4;k++)x.fillRect(i*128+26+(k%2)*42,j*128+26+(k>>1)*42,34,34)}}x.strokeStyle='#8fcbe8';x.lineWidth=46;x.lineCap='round';x.beginPath();x.moveTo(-20,h*.2);x.bezierCurveTo(w*.35,h*.12,w*.5,h*.34,w+30,h*.24);x.stroke();x.strokeStyle='#fff';x.lineWidth=20;for(let i=0;i<=w/128;i++){x.beginPath();x.moveTo(i*128,0);x.lineTo(i*128,h);x.stroke()}for(let j=0;j<=8;j++){x.beginPath();x.moveTo(0,j*128);x.lineTo(w,j*128);x.stroke()}x.strokeStyle='#ffd36b';x.lineWidth=30;x.beginPath();x.moveTo(0,h*.5);x.lineTo(w,h*.5);x.stroke()});
const celular=(p,o={})=>{const g=gr(p,o.x||0,o.y||0,o.z||0);g.scale.setScalar(o.s||1);g.rotation.set(o.rx||0,o.ry||0,o.rz||0);add(g,bx(1.5,3,.17,.08),M(o.cor||'#262d3d',.35,.25));const mp=!o.tela||o.tela=='mapa';const q=add(g,new T.PlaneGeometry(1.34,2.76),LUZ(mp?'#ffffff':o.tela,mp?{map:ruasT()}:{}),0,0,.09);q.material.toneMapped=false;add(g,cap(.025,.22,4,8),M('#0f1420',.4),0,1.33,.095,{rz:PI/2});g.q=q;g.t=gr(g,0,0,.1);return g};
/* ---------- rosto de close: cabeça numa malha só, com buraco de boca de verdade (o shader recorta), lábios, dentes, língua e pálpebras refeitos a cada pose. Tudo função pura do que foi pedido no quadro ---------- */
const _RA=.499,_RB=.53,_RC=.484,_gs=(d,s)=>Math.exp(-d*d/(2*s*s)),_bola=(x,y,z,a,b,c,s)=>Math.exp(-((x-a)**2+(y-b)**2+(z-c)**2)/(2*s*s));
/* campos de deformação: queixo, bochecha esq, bochecha dir (sobem), bochechas infladas */
const _boch=l=>(x,y,z)=>{const k=_bola(x,y,z,l*.25,-.13,.39,.095);return[l*.022*k,.04*k,.04*k]};
const _CAMPOS=[(x,y,z)=>{const f=sm(-.17,-.38,y)*sm(-.32,.16,z);return[-x*.13*_gs(y+.3,.13)*sm(-.1,.2,z),-.17*f,.025*f]},_boch(-1),_boch(1),(x,y,z)=>{const a=_bola(x,y,z,.3,-.2,.33,.125)-_bola(x,y,z,-.3,-.2,.33,.125),k=Math.abs(a);return[a*.1,-.012*k,.055*k]}];
const _fixo=(x,y,z)=>{const k=_bola(x,y,z,.27,-.17,.36,.12)+_bola(x,y,z,-.27,-.17,.36,.12),q=_bola(x,y,z,0,-.45,.24,.1);return[Math.sign(x)*.012*k,-.012*q,.012*k+.026*q]};
let _caraG;const caraG=()=>{if(_caraG)return _caraG;const faz=w=>{const g=new T.SphereGeometry(1,112,84),p=g.attributes.position,b=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const x=p.getX(i)*_RA,y=p.getY(i)*_RB,z=p.getZ(i)*_RC,d=_fixo(x,y,z),e=w<0?[0,0,0]:_CAMPOS[w](x,y,z);b.set([x,y,z],i*3);p.setXYZ(i,x+d[0]+e[0],y+d[1]+e[1],z+d[2]+e[2])}g.setAttribute('b0',new T.BufferAttribute(b,3));g.computeVertexNormals();const m=g.attributes.normal,n=V();for(let j=0;j<=84;j++){const A=j*113,B=A+112;n.set(m.getX(A)+m.getX(B),m.getY(A)+m.getY(B),m.getZ(A)+m.getZ(B)).normalize();m.setXYZ(A,n.x,n.y,n.z);m.setXYZ(B,n.x,n.y,n.z)}return g};
 const g=faz(-1),H=_CAMPOS.map((_,i)=>faz(i));g.morphAttributes={};for(const c of['position','normal'])g.morphAttributes[c]=H.map(h=>{const a=h.attributes[c],y=g.attributes[c].array;for(let i=0;i<y.length;i++)a.array[i]-=y[i];return a});g.morphTargetsRelative=true;return _caraG=g};
let _irisT;const irisT=()=>_irisT||(_irisT=pin(256,256,(x,w)=>{const c=w/2,g=x.createRadialGradient(c,c*1.25,8,c,c,c);g.addColorStop(0,'#b06a30');g.addColorStop(.55,'#7d4220');g.addColorStop(.86,'#4a2412');g.addColorStop(1,'#1c0d08');x.fillStyle=g;x.fillRect(0,0,w,w);for(let i=0;i<70;i++){const a=i*PI/35+hs(i,3)*.06,r=c*(.72+.16*hs(i,4));x.strokeStyle=i%2?'rgba(226,150,80,.30)':'rgba(40,16,8,.28)';x.lineWidth=2+hs(i,5)*2;x.beginPath();x.moveTo(c+Math.cos(a)*c*.45,c+Math.sin(a)*c*.45);x.lineTo(c+Math.cos(a)*r,c+Math.sin(a)*r);x.stroke()}x.fillStyle='#0d0605';x.beginPath();x.arc(c,c,c*.56,0,7);x.fill()}));
/* malha de grade (nu x nv) cujos pontos mudam a cada pose */
const grade=(nu,nv,inv=0)=>{const g=new T.BufferGeometry,I=[],n=(nu+1)*(nv+1);for(const a of['position','normal'])g.setAttribute(a,new T.BufferAttribute(new Float32Array(n*3),3));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;inv?I.push(a,a+1,b,b,a+1,b+1):I.push(a,b,a+1,b,b+1,a+1)}g.setIndex(I);const p=g.attributes.position,m=g.attributes.normal;g.p=(i,j,x,y,z)=>p.setXYZ(i*(nv+1)+j,x,y,z);g.n=(i,j,x,y,z)=>m.setXYZ(i*(nv+1)+j,x,y,z);g.pinta=f=>{const c=new Float32Array(n*3);for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const k=f(i,j);c.set([k.r,k.g,k.b],(i*(nv+1)+j)*3)}g.setAttribute('color',new T.BufferAttribute(c,3));return g};g.ok=c=>{p.needsUpdate=m.needsUpdate=true;c||g.computeVertexNormals()};return g};
/* bocas: [cx,cy,w,cima,baixo,cantos,torta,expoente,lábio,queixo,dente] */
const _BOCAS={sorri:[0,-.262,.135,0,0,.062,0,.5,.021,0,0],triste:[0,-.222,.1,0,0,-.05,0,.5,.02,0,0],reta:[0,-.235,.092,0,0,.002,0,.5,.02,0,0],o:[0,-.235,.048,.036,.042,0,0,.5,.021,.1,0],aberta:[0,-.205,.142,.004,.115,.04,0,.42,.017,.2,.036]},
 _BB=[0,-.234,.152,.066,.13,0,0,.5,.018,1,.05],_BR=[0,-.2,.185,.004,.135,.066,0,.4,.016,.42,.046],_BS=[0,-.24,.05,.045,.05,0,0,.5,.021,.22,0],_BG=[0,-.232,.07,0,0,-.014,0,.5,.027,0,0],_BM=[.022,-.25,.125,0,0,.03,.036,.5,.021,0,0];
/* bocejador(pessoa): q.boc(k,t) q.segura(v,t) q.malandro(v) q.susto(v) q.ri(v) q.boca(nome) q.cenho(v) q.olha(x,y) q.pal(v). Combináveis; chamar vive(t) antes */
const bocejador=(q,o={})=>{const h=q.hd,ve=h.children[0],pm=ve.material,cor=pm.color.clone(),cb=q.olhos[0].so.material,R=new T.Group,U={bA:{value:new T.Vector4(0,0,1,.5)},bB:{value:new T.Vector4},rub:{value:0},cr:{value:0}};
 const escuro=cor.getHSL({}).l<.12,mis=(c,k)=>C(cor,c,k),dobra=M(mis('#3a1208',.5),.8);
 /* pele com corado pintado, rubor geral e o recorte da boca */
 const pe=pm.clone();pe.roughness=.56;pe.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='attribute vec3 b0;varying vec3 vB;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvB=b0;');s.fragmentShader='varying vec3 vB;uniform vec4 bA,bB;uniform float rub,cr;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
if(vB.z>0.&&bB.x+bB.y>.003){float X=(vB.x-bA.x)/bA.z;if(abs(X)<1.){float m=bA.y+bB.z*X*X+bB.w*X,f=pow(1.-X*X,bA.w);if(vB.y<m+bB.x*f&&vB.y>m-bB.y*f)discard;}}
float ch=exp(-(pow(abs(vB.x)-.29,2.)+pow(vB.y+.13,2.)*1.5)/.0105)*step(0.,vB.z),nb=exp(-(vB.x*vB.x+pow(vB.y+.05,2.))/.012)*step(0.,vB.z);
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.18,.62,.52)+vec3(.05,0.,0.),clamp(ch*(.5+.42*cr)+nb*.22,0.,1.));
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.22,.5,.42)+vec3(.09,0.,0.),rub*(.45+.55*smoothstep(.35,-.2,vB.y)));`).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.55,.4)*.28*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.4);')};pe.customProgramCacheKey=()=>'rosto1';
 h.remove(ve);h.add(R);h.children.pop();h.children.unshift(R);const cara=add(R,caraG(),pe);cara.frustumCulled=false;
 /* o que existia e sai de cena */
 for(const c of h.children)if(c.geometry&&(c.position.y===-.13&&Math.abs(c.position.x)===.32||c.position.y===-.05&&c.position.x===0))c.visible=false;for(const n in q.B)q.B[n].visible=false;
 /* orelhas com dobra */
 for(const c of h.children)if(c.geometry&&Math.abs(c.position.x)===.5&&c.position.y===-.02){const s=Math.sign(c.position.x),g=gr(R,s*.505,-.02,.0);c.scale.set(.55,1.12,.8);g.rotation.y=s*.62;add(g,ro(.082,.021,PI*1.45,30),pm,0,.012,.035,{s:[.82,1.18,1],rz:s>0?-PI*.62:PI*.17});add(g,bo(.062,18,14),M(mis('#7a2a18',.35),.75),s*.004,.0,.03,{s:[.8,1.15,.5]});add(g,bo(.03,14,10),pm,-s*.03,-.012,.05,{s:[.7,1.1,.7]})}
 /* franja recuada para as sobrancelhas aparecerem */
 for(const c of h.children)if(c.geometry?.parameters?.radius===.17&&c.position.z>.1&&c.position.y>.2){const f=sm(.1,.3,c.position.z);c.position.y+=.125*f;c.position.z-=.115*f}
 for(const c of h.children)if([.56,.555].includes(c.geometry?.parameters?.radius)){c.rotation.x=-.58;c.position.y+=.035;c.position.z-=.02}
 /* nariz */
 const nz=gr(R,0,-.05,.5),mn=pm.clone();mn.color=mis('#e0563a',.13);mn.roughness=.5;add(nz,bo(.066,32,24),mn,0,0,0,{s:[1.02,.95,1]});const asa=[-1,1].map(s=>({s,a:add(nz,bo(.036,18,14),mn),f:add(nz,bo(.0155,14,10),M('#3a1410',.9))}));nz.children.forEach(x=>x.castShadow=false);
 /* olhos */
 const OL=q.olhos.map(({e,s,so})=>{e.children.forEach(c=>c.visible=false);const g=gr(e);g.scale.set(.117,.14,.07);add(g,bo(1,56,40),M('#fffdf9',.22));const ir=gr(g),IG=new T.SphereGeometry(1.03,48,14,0,PI*2,0,.64);IG.rotateX(PI/2);{const p=IG.attributes.position,u=IG.attributes.uv,S=2*1.03*Math.sin(.64);for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)/S,.5+p.getY(i)/S)}const im=add(ir,IG,M('#ffffff',.16,0,{map:irisT()}),0,0,0,{s:[1,.93,1]});im.receiveShadow=true;const br1=add(e,bo(.0195,14,12),LUZ('#fff'),0,0,0,{s:[1,1.15,.4]}),br2=add(e,bo(.0095,10,8),LUZ('#ffe9d6'),0,0,0,{s:[1,1,.4]});
  const lc=grade(26,7),lb=grade(26,7),ci=grade(30,7,1),mL=M(mis('#c2503a',.05),.6),cil=M(C(cb.color,'#1a0b06',.88),.7),a=add(e,lc,mL),b=add(e,lb,mL),c=add(e,ci,cil);for(const x of[a,b,c])x.frustumCulled=false;b.castShadow=c.castShadow=false;const pg=grade(24,6),po=add(e,pg,M('#5fb4ee',.03,.05,{transparent:true,opacity:.6,depthWrite:false,emissive:'#58aeea',emissiveIntensity:.3}));po.frustumCulled=po.castShadow=false;
  /* sobrancelha arqueada, afinando para fora */
  const sg=grade(20,10,1);for(let i=0;i<=20;i++){const u=i/10-1,w=u*s,r=.027*Math.pow(Math.max(0,1-Math.pow(Math.abs(u),3.2)),.5)*(1-.32*Math.max(0,w)),cx=.024*(1-u*u)-.008,cz=-.034*u*u-.012*w;for(let j=0;j<=10;j++){const an=j/10*PI*2;sg.p(i,j,cx+Math.cos(an)*r,-u*.106,cz+Math.sin(an)*r*.72)}}sg.ok();so.geometry=sg;so.frustumCulled=false;so.material.side=2;
  const ru=[0,1,2].map(i=>add(R,cap(.0055,.045-.006*Math.abs(i-1),4,8),dobra));ru.forEach(x=>x.castShadow=false);
  const gt=add(R,tor([[0,-.036],[.02,-.031],[.033,-.012],[.032,.006],[.02,.032],[.008,.058],[0,.07]],20),M('#8ed2fb',.04,.05,{transparent:true,opacity:.88,emissive:'#6fc0f5',emissiveIntensity:.35})),gb=add(gt,bo(.008,8,8),LUZ('#fff'),-.01,.002,.028);gt.castShadow=false;return{e,s,so,g,ir,im,br1,br2,lc,lb,ci,a,b,c,po,pg,ru,gt}});
 /* boca */
 const NL=84,lg=grade(NL,8,1),lic=mis('#8a2a26',.42),lic2=mis('#5a1614',.5),CO=[lic2,lic2,lic,lic,lic,lic,mis('#8a2a26',.3),mis('#8a2a26',.12),cor];lg.pinta((i,j)=>CO[j]);const lab=add(R,lg,M('#fff',.66,0,{vertexColors:true}));
 const li=grade(40,8,1),lin=add(R,li,M(mis('#2a0806',.78),.75)),cg=grade(NL,9),cE=new T.Color('#9a3238'),cF=new T.Color('#23040a');cg.pinta((i,j)=>cE.clone().lerp(cF,sm(0,.62,j/9)));const cav=add(R,cg,LUZ('#fff',{vertexColors:true,side:2}));
 const dg=grade(72,6),den=add(R,dg,M('#fffaf0',.2,0,{side:2,emissive:'#fff0e0',emissiveIntensity:.14}));
 const tg=bo(1,40,30);{const p=tg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=_gs(x,.13)*sm(-.2,.6,y+z*.5);p.setXYZ(i,x,y-.17*f,z-.1*f)}tg.computeVertexNormals()}const lin2=add(R,tg,M('#ee7078',.36,0,{emissive:'#b03040',emissiveIntensity:.16})),uv=add(R,cap(.013,.03,6,12),M('#d9525e',.5,0,{emissive:'#7a1c28',emissiveIntensity:.3}));for(const x of[lab,lin,cav,den,lin2,uv]){x.castShadow=false;x.frustumCulled=false}for(const x of[cav,den,lin2,uv])x.receiveShadow=false;
 /* compatível com quem espera boca, queixo e lágrimas como últimos filhos da cabeça */
 for(let i=0;i<4;i++)gr(h);
 const P={t:0,k:0,seg:0,mal:0,sus:0,ri:0,boca:'sorri',pal:0,cen:0,x:0,y:0},w4=[0,0,0,0];let sujo=true,on=[0,0,0];
 /* ponto da pele já deformada, a partir da pele em repouso (x,y), afastado d para fora */
 const sf=(x,y,d=0)=>{const z=_RC*Math.sqrt(Math.max(.0004,1-(x/_RA)**2-(y/_RB)**2)),f=_fixo(x,y,z);let X=x+f[0],Y=y+f[1],Z=z+f[2];for(let i=0;i<4;i++)if(w4[i]){const e=_CAMPOS[i](x,y,z);X+=e[0]*w4[i];Y+=e[1]*w4[i];Z+=e[2]*w4[i]}let a=x/_RA**2,b=y/_RB**2,c=z/_RC**2;const l=Math.hypot(a,b,c);return[X+a/l*d,Y+b/l*d,Z+c/l*d]},ler=(a,b,k)=>k?a.map((x,i)=>x+(b[i]-x)*k):a;
 const monta=()=>{sujo=false;const{t,k,seg,mal,sus,ri}=P,a=k*k*(3-2*k),luta=sm(0,.1,k)*(1-sm(.2,.5,k)),abre=sm(.09,.92,k),s1=Math.sin(t*37),s2=Math.sin(t*23+1.3),tr=(s1*.6+s2*.4);
  let b=_BOCAS[P.boca]||_BOCAS.sorri;b=ler(b,_BM,mal);b=ler(b,_BS,sus);b=ler(b,_BR,ri);if(seg){const g=_BG.slice();g[0]+=.006*s2;g[1]+=.004*s1;g[2]+=.004*s2;g[5]+=.012*s1;g[6]=.013*Math.sin(t*17);b=ler(b,g,seg)}
  if(k>0){b=ler(b,[.012*s2*luta,-.24,.088,0,0,-.016+.012*s1,.024*Math.sin(t*13+.6),.5,.022,0,0],sm(0,.12,k));b=ler(b,_BB,abre);b[0]+=.012*Math.sin(t*11)*luta;b[6]+=.02*Math.sin(t*13+.6)*luta;b[3]+=.003*Math.sin(t*9)*a;b[4]+=.004*Math.sin(t*9)*a}
  const[cx,cy0,w,up,dn,can,sk,ex,lw,jw,dt]=b,ab=up+dn,cy=cy0,mk=1-a;w4[0]=jw;w4[1]=cl(ri*.95+sus*-.1+.75*a+(P.boca=='sorri'?.22:P.boca=='aberta'?.5:0)*mk*(1-seg)*(1-sus)*(1-ri)+.1*mal*mk);w4[2]=cl(w4[1]+.75*mal*mk*(1-ri));w4[3]=seg*(1+.09*s1)+luta*.4*(1-seg);cara.morphTargetInfluences.splice(0,4,...w4);
  U.bA.value.set(cx,cy,w,ex);U.bB.value.set(up,dn,can,sk);U.rub.value=cl(seg*.38+luta*.2+a*.1+ri*.08);U.cr.value=cl(seg*.6+ri*.5+a*.4);
  const abt=sm(.004,.07,ab),me=X=>cy+can*X*X+sk*X,uL=[];
  /* contorno e lábios */
  const perf=[[-.45,-1.5],[-.12,-.2],[.12,.75],[.36,1.05],[.6,.85],[.8,.5],[.95,.22],[1.12,.03],[1.35,-.25]],hh=.0125;
  for(let i=0;i<=NL;i++){const f=i/NL*PI*2,X=Math.cos(f),S=Math.sin(f),as=Math.abs(S)<1e-6?0:Math.abs(S),H=S>=0?up:dn,x=cx+w*X,y=me(X)+Math.sign(S)*H*Math.pow(as,2*ex);let nx=X*(H+.01),ny=S*w;const m=(2*can*X+sk)/w;nx-=m*ny;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;
   const L=lw*mix(.16+.84*Math.pow(as,.75),.8+.2*as,abt)*(S>=0?1-.2*_gs(X,.13)*(1-.5*abt):1.22);uL.push([x,y,X,S]);for(let j=0;j<=8;j++){const[d,z]=perf[j],p=sf(x+nx*L*d,y+ny*L*d,hh*z*mix(.45+.55*as,1,abt));lg.p(i,j,...p)}}
  lg.ok();{const n=lg.attributes.normal,v=V();for(let j=0;j<=8;j++){const B=NL*9+j;v.set(n.getX(j)+n.getX(B),n.getY(j)+n.getY(B),n.getZ(j)+n.getZ(B)).normalize();n.setXYZ(j,v.x,v.y,v.z);n.setXYZ(B,v.x,v.y,v.z)}}
  /* risco da boca fechada, com cantinhos */
  lin.visible=ab<.02;if(lin.visible){const e=1-sm(.004,.02,ab);for(let i=0;i<=40;i++){const X=(i/20-1)*1.07,can2=Math.abs(X)>.9?(Math.abs(X)-.9)*.05*Math.sign(can+.004):0,r=(.0088+.0035*Math.pow(Math.abs(X)/1.07,6))*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(X)/1.071,14)))*e*(1-.25*seg),c=sf(cx+w*X,me(X)+can2,.0085),m=(2*can*X+sk)/w,l=Math.hypot(1,m);for(let j=0;j<=8;j++){const an=j/8*PI*2;li.p(i,j,c[0]-m/l*Math.cos(an)*r,c[1]+Math.cos(an)*r/l,c[2]+Math.sin(an)*r)}}li.ok()}
  /* céu da boca, dentes, língua */
  const ab1=ab>.003;cav.visible=ab1;den.visible=ab1&&dt>.004;lin2.visible=ab>.02;uv.visible=k>.45;if(ab1){const T1=sf(cx,cy+up),B1=sf(cx,cy-dn),my=(T1[1]+B1[1])/2,alt=T1[1]-B1[1],D=.06+.55*alt;for(let i=0;i<=NL;i++){const[x,y]=uL[i],p=sf(x,y,-.004);for(let j=0;j<=9;j++){const u=j/9,c=Math.pow(Math.cos(u*PI/2),.45);cg.p(i,j,cx+(p[0]-cx)*c,mix(my,p[1],c),p[2]-Math.min(D,.26)*Math.sin(u*PI/2))}}cg.ok(1);
   if(den.visible){const lar=.93,n=8,yt=X=>me(X)+up*Math.pow(Math.max(0,1-X*X),ex);for(let i=0;i<=72;i++){const u=i/72*2-1,X=u*lar,f=(u+1)/2*n,q1=(f%1)*2-1,bd=Math.pow(Math.abs(i==72?1:q1),5),y0=yt(X)+.012,ce=yt(0),fun=dt*(1-.28*u*u)*(1-.14*bd-.05*(Math.floor(f)%2)*(1-bd)),yb=Math.min(y0-.0005,mix(yt(X),ce,.55*(up>.02?1:0))-fun);for(let j=0;j<=6;j++){const v=j/6,y=mix(y0,yb,v),p=sf(cx+w*X,Math.max(y,me(X)-dn),0);dg.p(i,j,p[0],p[1]*1,p[2]-.03+.007*(1-bd)-.012*Math.pow(v,6))}}dg.ok()}
   const lz=.075,cyL=B1[1]+alt*(.13+.02*Math.sin(t*5)*a);lin2.position.set(cx,cyL,B1[2]-.028-lz+.02*a);lin2.scale.set(w*mix(.74,.66,a),alt*.27+.006,lz);lin2.rotation.x=-.25*a;uv.position.set(cx+.004*Math.sin(t*15),T1[1]-.075,T1[2]-.12)}
 /* nariz */
  const fl=cl(seg*(1+.12*s1)+.45*a+.2*sus);nz.position.set(0,-.05+.024*a+.008*ri+.006*seg,.502);nz.scale.set(1+.04*fl,1-.05*a,1);asa.forEach(({s,a:A,f})=>{A.position.set(s*(.047+.014*fl),-.022+.004*fl,-.004);A.scale.set(1+.15*fl,.85+.2*fl,1);f.position.set(s*(.029+.009*fl),-.05,.018);f.scale.set(1+.6*fl,.5+.35*fl,1)});
  /* olhos */
  const fy=sm(.16,.62,k),pisca=P.pal;OL.forEach(E=>{const{s}=E;let hu=.83,hl=.88,c0=0,ar=-.04,tl=0;const m1=(x,y,z)=>mix(x,y,z);hu=m1(hu,s>0?.62:.4,mal);hl=m1(hl,.62,mal);const seg1=seg;hu=m1(hu,1,seg1);hl=m1(hl,.9,seg1);hu=m1(hu,1,sus);hl=m1(hl,1,sus);
   const fr=cl(ri*1.08);hu*=1-fr;hl*=1-fr;c0=m1(c0,-.22,fr);ar=m1(ar,.5,fr);hl*=1-.25*w4[s>0?2:1]*(1-seg);hu*=1-fy;hl*=1-sm(.45,1,fy);c0=m1(c0,-.1,fy);ar=m1(ar,.36+.1*a,fy);tl=m1(tl,-.12,fy);hu*=1-(s>0?.2:.5)*luta*(1-seg);hl*=1-(s>0?.1:.35)*luta*(1-seg);const pf=pisca*(1-Math.max(fy,fr));hu*=1-pf;hl*=1-pf;c0=m1(c0,-.34,pf);ar=m1(ar,-.2,pf);
   const fe=1-cl((hu+hl)/.5),es=1+.1*sus+.07*seg-.04*fy;E.e.scale.set(es,es,1-.3*fe);E.g.scale.z=.07*(1-.5*sm(.5,.92,fe));const afu=sm(.7,1,fe);const X1=117e-3*1.075,Y1=.14*1.075,Z1=.07*1.12,arco=x=>Math.sqrt(Math.max(0,1-x*x)),yc=x=>c0+ar*(1-x*x)+tl*x*s,lim=(x,y)=>{const r=arco(x)*.998;return Math.max(-r,Math.min(r,y))},pr=.0+.12*Math.max(fy,fr);
   for(const[G,sg,H]of[[E.lc,1,hu],[E.lb,-1,hl]]){for(let i=0;i<=26;i++){const x=-Math.cos(i/26*PI)*sg,r=arco(x),y0=lim(x,yc(x)*Math.min(1,r*2.2)+sg*H*r-(H<.03?sg*.012:0));for(let j=0;j<=7;j++){const v=j<2?0:(j-1)/6,y=mix(y0,sg*r,v*v*(3-2*v)*.5+v*.5),z=Math.sqrt(Math.max(0,1-x*x-y*y)),e1=(j==0?.9:1)*(1+pr*_gs(y-y0,.25)*r*.5);let nx=x/X1,ny=y/Y1,nz2=z/Z1;if(j<2)ny-=sg*(j?5:16);const l=Math.hypot(nx,ny,nz2)||1;G.p(i,j,x*X1*(j?1:.95),y*Y1,z*Z1*e1*(1-(sg<0?.4:.12)*afu*v));G.n(i,j,nx/l,ny/l,nz2/l)}}G.ok(1)}
   /* linha dos cílios acompanha a pálpebra de cima */
   for(let i=0;i<=30;i++){const u=i/15-1,x=u*.985,r=arco(x),y=lim(x,yc(x)*Math.min(1,r*2.2)+hu*r),z=Math.sqrt(Math.max(0,1-x*x-y*y)),gr1=(.0062+.0068*fe)*Math.pow(Math.max(0,1-Math.pow(Math.abs(u),5)),.6)*(1+.35*u*s);for(let j=0;j<=7;j++){const an=j/7*PI*2;E.ci.p(i,j,x*X1,y*Y1+Math.cos(an)*gr1,z*Z1*(1+pr*r*.5)+.001+Math.sin(an)*gr1)}}E.ci.ok();
   const vis=hu+hl>.04;E.ir.visible=E.br1.visible=E.br2.visible=vis;const gx=P.x*.42+(mal?.26*mal:0),gy=P.y*.36+.05*sus;E.ir.rotation.set(-gy,gx,0);const is=1-.16*sus-.08*seg;E.im.scale.set(is,.93*is,1);E.im.position.z=.012+.4*(1-is);
   const br=(M1,dx,dy)=>{const x=Math.sin(gx)*.85+dx,y=Math.sin(gy)*.85+dy,z=Math.sqrt(Math.max(.05,1-x*x-y*y)),aL=(yc(x)+hu*arco(x)-y)*6;M1.position.set(x*.117,y*.14,z*E.g.scale.z*1.045);M1.visible=vis&&aL>0};br(E.br1,.2,.24);br(E.br2,-.22,-.24);
   const poc=seg*sm(.35,.9,seg)*(1-fy)*(1-pf);E.po.visible=poc>.02;if(E.po.visible){for(let i=0;i<=24;i++){const x=(i/12-1)*.86,r=arco(x),b0=yc(x)*Math.min(1,r*2.2)-hl*r-.03,e0=(.56+.05*Math.sin(t*9+x*5))*poc*Math.pow(Math.max(0,1-(x/.861)**2),.5);for(let j=0;j<=6;j++){const v=j/6,y=lim(x,b0+e0*v);E.pg.p(i,j,x*.117,y*.14,.07*Math.sqrt(Math.max(0,1-x*x-y*y))*1.035+.0025*poc*Math.sin(PI*v))}}E.pg.ok()}
   /* ruguinhas de riso no canto e lágrima */
   const rg=Math.max(sm(.45,1,k),ri*.9)*(E.e.visible?1:0);E.ru.forEach((x,i)=>{x.visible=rg>.03;const c=sf(s*(.335+.008*(i==1)),.066+(i-1)*.036,-.0015);x.position.set(...c);x.rotation.set(0,s*.75,PI/2+s*(i-1)*.42,'YXZ');x.scale.setScalar(Math.max(.001,rg))});
   const lv=Math.max(sm(.72,1,k),.72*sm(.55,1,seg)*(s>0?1:.75))*(E.e.visible?1:0),de=.01*Math.sin(t*2.6);E.gt.visible=lv>.02;const gp=sf(s*(.292+.01*lv),.012-.05*lv+de,.012);E.gt.position.set(...gp);E.gt.rotation.set(-.1,s*.6,s*.12,'YXZ');E.gt.scale.set(.92*lv,lv,.62*lv);
   /* sobrancelha */
   const ce=P.cen*mk,sb=.024*a+.038*sus+.036*seg+.03*ri+mal*(s>0?.055:-.022)+Math.abs(ce)*.02-.012*luta,y=.288+sb;const rot=ce*.45-.22*a-.18*sus-.34*seg-.1*ri+mal*(s>0?-.2:.16);E.so.position.set(s*(.195-.006*a),y,mix(.418,.405,cl((y-.29)/.08)));E.so.rotation.set(0,s*.38,PI/2+s*rot,'YXZ');E.so.scale.set(1+.25*sus,1,1)})};
 const cabe=()=>{const{t,k,seg,sus,ri}=P,a=k*k*(3-2*k);h.rotation.x=(o.incl??-.2)*a-.06*sus-ri*(.09+.03*Math.sin(t*15))+.05*seg+.006*Math.sin(t*41)*seg;h.scale.y=1+.045*a+.012*sus;sujo=true;return q};
 const uM=h.updateMatrixWorld;h.updateMatrixWorld=function(f){if(sujo)monta();uM.call(this,f)};
 const vv=q.vive;q.vive=t=>{h.rotation.z=0;P.t=t;vv(t);sujo=true};q.pal=v=>{P.pal=cl(v);sujo=true};q.olha=(x,y)=>{P.x=cl(x,-1,1);P.y=cl(y,-1,1);sujo=true};q.cenho=v=>{P.cen=v;sujo=true};q.boca=n=>{P.boca=n;sujo=true};
 q.boc=(k,t=P.t)=>{P.k=cl(k);P.t=t;q.ab=P.k*P.k*(3-2*P.k);return cabe()};q.segura=(v,t=P.t)=>{P.seg=cl(v);P.t=t;return cabe()};q.malandro=v=>{P.mal=cl(v);return cabe()};q.susto=v=>{P.sus=cl(v);return cabe()};q.ri=v=>{P.ri=cl(v);return cabe()};q.rosto=R;q.sf=sf;q.boc(0);return q};
/* curva do bocejo no tempo: começa em a, dura d; sobe devagar, segura, fecha rápido */
const curva_b=(t,a,d=2.4)=>{const u=(t-a)/d;return u<=0||u>=1?0:u<.42?sm(0,.42,u):u<.74?1-.06*Math.sin((u-.42)*20):1-sm(.74,1,u)};
/* pessoas variadas já com bocejo: tipo(i) */
const TIPOS=[{},{pele:'#f0c19c',cab:'#5a3420',corte:'longo',roupa:'#e08a3c'},{pele:'#6f432a',cab:'#1a1210',corte:'curto',roupa:'#ffc42e'},{pele:'#e2b08a',cab:'#c98a3a',corte:'coque',roupa:'#e87fa8'},{pele:'#8d5a3b',cab:'#e9e6e0',corte:'curto',roupa:'#8a63c0',oculos:1},{pele:'#f3cdb0',cab:'#8a4a26',corte:'cachos',roupa:'#3f8fe0'},{pele:'#a86f47',cab:'#23150f',corte:'longo',roupa:'#e2503a',oculos:1},{pele:'#f0c19c',cab:'#23150f',corte:'curto',roupa:'#3fae5a'},{pele:'#6f432a',cab:'#23150f',corte:'coque',roupa:'#2fa39a'},{pele:'#e2b08a',cab:'#b9b4ac',corte:'coque',roupa:'#c9452f',oculos:1}];
const tipo=(p,i,o={})=>{const c={...TIPOS[i%TIPOS.length],...o};return bocejador(pessoa(p,{fase:.37*i,...c}),{pele:c.pele||'#b8754a'})};
/* onda de luz que sai da boca (o "contágio"): f(k 0..1) */
const sopro=(p,x,y,z,cor='#7fe6d8')=>{const L=[];for(let i=0;i<3;i++){const m=new T.MeshBasicMaterial({color:cor,transparent:true,opacity:0,depthWrite:false});L.push(add(p,ro(1,.05,PI*2,48),m,x,y,z))}return k=>L.forEach((o,i)=>{const u=cl(k*1.5-i*.22);o.visible=u>0&&u<1;o.scale.setScalar(.15+u*2.2);o.material.opacity=.7*(1-u)*sm(0,.1,u)})};
/* fundo com raios girando (estúdio): raios(S,cor,op).rotation.z */
const raios=(S,cor='#ffffff',op=.12,z=-7,y=2)=>{const g=gr(S.s,0,y,z);for(let i=0;i<12;i++){const a=i*PI/6,m=new T.MeshBasicMaterial({color:cor,transparent:true,opacity:op,depthWrite:false,side:2});add(g,ext([[0,0],[Math.cos(a-.12)*30,Math.sin(a-.12)*30],[Math.cos(a+.12)*30,Math.sin(a+.12)*30]],.01),m)}S.anim.push(t=>g.rotation.z=t*.18);return g};
/* três luzes de fase no alto: f(n acesa 0..3, t) */
const FC=['#3fcf6a','#ffc42e','#ff4a34'];
const luzes=(p,x,y,z,s=1)=>{const g=gr(p,x,y,z);g.scale.setScalar(s);add(g,bx(3.5,1.25,.35,.3),M('#1b2233',.4,.3),0,0,-.1);const L=[-1.08,0,1.08].map((a,i)=>{const m=new T.MeshStandardMaterial({color:FC[i],emissive:FC[i],emissiveIntensity:0,roughness:.35});m.userData.f=1;const b=add(g,bo(.42,28,20),m,a,0,.12,{s:[1,1,.5]});const h=brilho(g,a,0,.35,.01,FC[i],.8);const n=placa(g,String(i+1),a,0,.36,.42,{fixa:1,cor:'#fff'});return{m,h,b,n}});return{g,f(n,t=0){L.forEach((l,i)=>{const on=i<n;l.m.emissiveIntensity=on?.75+.15*Math.sin(t*6):.0;l.m.color.set(on?FC[i]:C(FC[i],'#1a2030',.72));l.h.scale.setScalar(on?2.4:.001)})}}};
const cerebro=(p,x,y,z,s=1,op=1)=>{const g=gr(p,x,y,z);g.scale.setScalar(s);const m=op<1?new T.MeshStandardMaterial({color:'#f29a9a',transparent:true,opacity:op,roughness:.35,depthWrite:false}):M('#ef8f92',.45);for(const k of[-1,1]){const q=new T.SphereGeometry(1,96,72),a=q.attributes.position,v=V();for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);const f=Math.sin(v.x*7+Math.sin(v.y*8+k)*1.6)+Math.sin(v.z*8+Math.sin(v.x*6-v.y*5)*1.9),r=1+.055*(Math.abs(f)-.9);v.multiplyScalar(r);if(v.x*k<0)v.x*=.12;a.setXYZ(i,v.x*.78,v.y*.82,v.z*1.12)}q.computeVertexNormals();add(g,q,m,k*.06,0,0)}add(g,bo(.42,28,20),op<1?m:M('#d97a80',.5),0,-.62,-.72,{s:[1.3,.8,1]});add(g,cap(.17,.6),op<1?m:M('#e08a8a',.5),0,-.95,-.35,{rx:.25});return g};

/* PLACAR DO JOGO: 6 lâmpadas numa barra só (a 6ª é uma estrela). O mesmo em todo começo de fase. pl.f(n acesas, t, k) : k 0..1 acende a n-ésima; cores FC6. Largura ~3.6 com s=1 */
const FC6=['#3fcf6a','#22b8d6','#8a5be0','#ff4a34','#ff9a2a','#ffd23e'];
const placar=(p,x,y,z,s=1)=>{const g=gr(p,x,y,z);g.scale.setScalar(s);add(g,bx(3.7,.86,.34,.3),M('#1b2233',.4,.3),0,0,-.12);add(g,bx(3.78,.94,.2,.3),M('#ffc42e',.3,.4),0,0,-.2);const L=FC6.map((c,i)=>{const m=new T.MeshStandardMaterial({color:C(c,'#1a2030',.75),emissive:c,emissiveIntensity:0,roughness:.35});m.userData.f=1;const a=-1.5+i*.6,o=gr(g,a,0,.1);if(i==5){const P=[];for(let j=0;j<10;j++){const r=j%2?.15:.31,b=-PI/2+j*PI/5+PI;P.push([Math.cos(b+PI/2-PI/2)*r,Math.sin(b)*r])}const e=add(o,ext(P,.1,.03),m,0,0,-.03);e.rotation.z=0}else add(o,bo(.25,26,18),m,0,0,0,{s:[1,1,.5]});const n=i<5?placa(o,String(i+1),0,0,.16,.27,{fixa:1,cor:'#fff'}):null,h=brilho(o,0,0,.2,.01,c,.55);return{m,h,o,c}});
 return{g,L,f(n,t=0,k=1){L.forEach((l,i)=>{const v=i<n-1?1:i==n-1?cl(k):0;l.m.color.copy(C(C(l.c,'#1a2030',.75),l.c,v));l.m.emissiveIntensity=v*(i==n-1?.42+.08*Math.sin(t*7):.22);l.h.scale.setScalar(.001+v*(i==n-1?1.15:.7));l.o.scale.setScalar(1+(i==n-1?.32*Math.sin(cl(k)*PI)+.12*v:0))})}}};
/* ---------- vira-lata caramelo ---------- */
/* orelha/folha: esfera deformada, base em y=0, ponta em y=h, afinando; dob dobra a ponta para a frente */
const folhaG=(w,h,d,dob=0,a=22,b=18)=>{const g=bo(1,a,b),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),v=(y+1)/2,l=1.12-.62*v*v,f=sm(.45,1,v),an=f*dob,yy=v<.55?v*h:(.55+(v-.55)*Math.cos(an*.6))*h;p.setXYZ(i,x*w*l,yy,z*d+(v>.45?(v-.45)*h*Math.sin(an*.75):0)+x*x*d*.5)}g.computeVertexNormals();return g};
/* meia casca de focinho (cima=1 ou baixo=-1), fechada por um disco */
const meiaG=(c,a=30,b=14)=>c>0?new T.SphereGeometry(1,a,b,0,PI*2,0,PI/2):new T.SphereGeometry(1,a,b,0,PI*2,PI/2,PI/2);
/* língua: tira grossa ao longo de z, a ponta enrola para cima */
const linguaG=(nu=30,nv=16)=>{const g=new T.BufferGeometry,I=[];g.setAttribute('position',new T.BufferAttribute(new Float32Array((nu+1)*(nv+1)*3),3));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,a+1,b,b,a+1,b+1)}g.setIndex(I);g.dobra=(L,w,e,cur,cai)=>{const p=g.attributes.position;let y=0,z=0;for(let i=0;i<=nu;i++){const u=i/nu,an=cur*sm(.5,1.02,u)-cai*(Math.sin(cl((u-.42)/.4)*PI)*1.5-.42*(1-sm(.15,.4,u)));if(i){y+=Math.sin(an)*L/nu;z+=Math.cos(an)*L/nu}const r=Math.sqrt(Math.max(0,1-Math.pow(cl((u-.72)/.28),2.2))),W=w*(.82+.25*Math.sin(u*PI*.8))*r*mix(.7,1,sm(0,.35,u)),E=e*(.35+.65*r)*(i==nu?0:1);for(let j=0;j<=nv;j++){const q=j/nv*PI*2,cx=Math.cos(q),sy=Math.sin(q),n=E*sy-(sy>0?E*.75*Math.exp(-cx*cx*14):0)+w*.16*cx*cx*(1-u*.5)*sm(0,.4,u);p.setXYZ(i*(nv+1)+j,W*cx,y+n*Math.cos(an),z-n*Math.sin(an))}}p.needsUpdate=true;g.computeVertexNormals()};g.dobra(.3,.1,.03,0,0);return g};
/* risquinho do olho fechado, curvado por cima da pálpebra */
const pregaG=()=>{const g=ro(.08,.0125,PI,30),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i)*.62;p.setXYZ(i,x,p.getY(i),p.getZ(i)+.084*Math.sqrt(Math.max(.05,1-x*x/.0133-y*y/.017)))}g.computeVertexNormals();return g};
/* cao: sentado de frente para +z, ~1.7 de altura. orelha: lado da orelha caída (1 = direita da tela, -1 = esquerda) */
const cao=(p,o={})=>{const q={x:0,y:0,z:0,ry:0,s:1,cor:'#d58a3a',orelha:1,fase:0,...o},g=gr(p,q.x,q.y,q.z);g.rotation.y=q.ry;g.scale.setScalar(q.s);
 const pe=M(q.cor,.8),es=M(C(q.cor,'#5a2408',.42),.85),cr=M(C(q.cor,'#fff4dc',.84),.85),pt=M('#1c1210',.22),na=M('#241614',.28),ro1=M('#e9938a',.7),bc=M('#fffdf8',.2),li=M('#f0697c',.38),ce=M('#c9525c',.6),fu=M('#3a0a12',.95),de=M('#fffdf2',.25),ver=M('#e02b26',.45),ou=M('#ffc93c',.28,.55);
 /* corpo */
 const tr=gr(g);add(tr,bo(.4,34,26),pe,0,.42,-.12,{s:[.86,1.08,.92],rx:.16});add(tr,bo(.27,28,22),pe,0,.68,.02,{s:[1,1,.92]});add(tr,cy(.2,.235,.3,34),pe,0,.84,.03);add(tr,bo(.25,48,40),cr,0,.55,.125,{s:[.78,1.15,.74]});
 const rabo=gr(g,0,.2,-.42);tubo(rabo,[[0,0,0],[.2,.0,-.1],[.42,.16,-.08],[.5,.42,-.02],[.4,.6,.02]],.062,pe,36,12);add(rabo,bo(.078,16,12),cr,.4,.6,.02,{s:[1,1.25,1]});
 for(const s of[-1,1]){add(g,bo(.23,26,20),pe,s*.27,.24,-.06,{s:[.82,1,1.12]});const pt2=gr(g,s*.33,.075,.2);pt2.rotation.y=s*.35;add(pt2,bo(.1,20,14),cr,0,0,0,{s:[.95,.74,1.4]});for(const k of[-1,0,1])add(pt2,bo(.036,12,10),cr,k*.052,-.012,.115+(k?0:.014));
  add(g,cap(.082,.36,8,18),pe,s*.135,.36,.16,{rx:-.06});const d=gr(g,s*.14,.075,.235);add(d,bo(.105,22,16),cr,0,0,0,{s:[.98,.74,1.25]});for(const k of[-1,0,1])add(d,bo(.04,12,10),cr,k*.058,-.012,.102+(k?0:.014))}
 /* coleira */
 const col=gr(tr,0,.8,.035);col.rotation.x=.2;add(col,ro(.225,.036,PI*2,48),ver,0,0,0,{rx:PI/2,s:[1,1,1.25]});const pl=gr(col,0,-.02,.285);add(pl,ro(.026,.008,PI*2,18),ou,0,-.02,.012);add(pl,cy(.062,.062,.016,30),ou,0,-.095,.022,{rx:PI/2-.12});
 /* cabeça: cab é livre para quem usa girar; hd é da animação */
 const cab=gr(g,0,.86,.04),hd=gr(cab);add(hd,bo(.4,44,34),pe,0,.31,0,{s:[1.06,.95,.93]});for(const s of[-1,1])add(hd,bo(.2,26,20),pe,s*.235,.2,.13,{s:[.95,.85,.95]});
 add(hd,bo(.2,26,20),cr,0,.43,.2,{s:[.34,1.05,.93],rx:-.32});
 for(let i=0;i<3;i++)add(hd,folhaG(.045,.15,.035,.9,12,10),pe,(i-1)*.045,.655-Math.abs(i-1)*.012,.02,{rz:-(i-1)*.45,rx:.15});
 /* olhos */
 const ol=[-1,1].map(s=>{const e=gr(hd,s*.178,.36,.293);e.rotation.set(-.06,s*.3,0);add(e,bo(.112,28,22),bc,0,0,0,{s:[.94,1.08,.62]});const i=gr(e,0,0,.03);add(i,bo(.088,24,18),M('#6b3413',.18),0,0,0,{s:[1,1.08,.52]});add(i,bo(.069,22,16),M('#120a08',.08),0,0,.018,{s:[1,1.08,.5]});add(i,bo(.024,12,10),LUZ('#fff'),.028,.036,.042,{s:[1,1.1,.5]});add(i,bo(.011,10,8),LUZ('#fff'),-.026,-.032,.044,{s:[1,1,.5]});
  const pa=gr(e),lc=add(pa,new T.SphereGeometry(.123,30,16,0,PI*2,0,PI*.5),pe),lb=add(pa,new T.SphereGeometry(.12,30,16,0,PI*2,PI*.5,PI*.5),pe),ri=add(e,pregaG(),M('#3a1a0c',.6),0,-.02,.012);pa.scale.set(.96,1.08,.7);const so=add(hd,cap(.021,.06,6,12),es,s*.172,.535,.293);return{e,i,lc,lb,ri,so,s}});
 /* focinho */
 const fo=gr(hd,0,.2,.17),up=gr(fo);add(up,meiaG(1),cr,0,-.01,.13,{s:[.185,.145,.235]});add(up,bo(1,26,20),cr,0,.035,.17,{s:[.12,.12,.19]});for(const s of[-1,1])add(up,bo(.1,24,18),cr,s*.082,-.012,.232,{s:[1.03,.78,1.12]});
 add(up,bo(.072,26,20),na,0,.098,.345,{s:[1.18,.82,.8]});for(const s of[-1,1])add(up,bo(.016,10,8),M('#050303',.9),s*.036,.088,.396,{s:[1,.75,.5]});add(up,bo(.018,12,8),LUZ('#fff'),-.028,.134,.374,{s:[1.5,.5,.5],rx:-.5});add(up,bo(.07,22,16),cr,0,-.008,.262,{s:[1.35,1.04,1.02]});add(up,cap(.0075,.05,4,8),na,0,.014,.331,{rx:.1});
 for(const s of[-1,1])for(const[a,b]of[[.1,.01],[.125,-.03],[.075,-.028]])add(up,bo(.0085,8,6),es,s*a,b,a>.12?.312:a>.09?.335:.34);
 const pal=gr(up);add(pal,meiaG(-1),ce,0,-.03,.12,{s:[.145,.05,.18]});for(let i=0;i<4;i++)add(pal,cap(.008,.12-.012*i,4,8),M('#b0434e',.6),0,-.076+i*.004,.08+i*.045,{rz:PI/2});for(const s of[-1,1]){add(pal,con(.02,.062,14),de,s*.092,-.095,.262,{rx:PI});for(let i=0;i<2;i++)add(pal,con(.014,.026,12),de,s*(.017+i*.032),-.078,.29-i*.01,{rx:PI});}
 const pg=add(fo,bo(1,48,36),pe),gar=add(fo,bo(1,48,36),fu,0,-.06,.03,{s:[.15,.1,.1]}),uv=add(fo,cap(.017,.035,6,10),ce,0,-.02,.13);
 const mb=gr(hd,0,.175,.17);add(mb,meiaG(-1),cr,0,0,.12,{s:[.15,.098,.205]});add(mb,meiaG(1),ce,0,-.004,.12,{s:[.14,.02,.193]});const lab=add(mb,ro(1,.075,PI*2,44),na,0,-.002,.12,{rx:PI/2,s:[.143,.197,.16]});const dt=gr(mb);for(const s of[-1,1]){add(dt,con(.018,.052,14),de,s*.106,.026,.238);for(let i=0;i<2;i++)add(dt,con(.012,.024,12),de,s*(.016+i*.028),.014,.303-i*.01);}
 const lg=linguaG(),ln=add(mb,lg,li,0,.016,-.03),so2=add(up,ro(.075,.0085,PI*.62,20),na,.078,-.014,.306,{rz:PI*1.19,s:[1,.9,1]}),so1=add(up,ro(.075,.0085,PI*.62,20),na,-.078,-.014,.306,{rz:PI*1.19,s:[1,.9,1]});
 const ble=add(hd,bo(.05,20,16),li,.035,.125,.425,{s:[.95,1.25,.5],rx:.15});
 /* orelhas: c caída, e em pé */
 const c=q.orelha<0?-1:1,oe=gr(hd,-c*.255,.565,-.02),oc=gr(hd,c*.3,.565,.045);add(oe,folhaG(.135,.36,.045,.9),es,0,-.03,0);add(oe,folhaG(.092,.25,.03,.45),ro1,0,.0,.032);add(oc,folhaG(.15,.44,.055,.3),es,0,.055,.0,{rz:PI});
 const P={t:0,k:0,x:0,y:0};
 const pose=()=>{const{t,k,x,y}=P,a=k*k*(3-2*k),f=q.fase,tr1=a*Math.sin(t*19)*.012*sm(.8,1,k),pi=((t*.9+f+.4)%3.3)<.13?1:0,fe=Math.max(pi,sm(.12,.6,k)),r=Math.sin(t*2.1+f),mx=(1-a);
  tr.scale.set(1+r*.008+a*.03,1+r*.01+a*.015,1+r*.014+a*.05);hd.position.y=r*.006+a*.03;hd.rotation.set(-.42*a+tr1+Math.sin(t*1.1+f)*.02*mx-y*.05*mx,(x*.12+Math.sin(t*.7+f)*.03)*mx,(-c*.07+Math.sin(t*.9+f)*.035)*mx+c*.05*a);
  fo.rotation.x=-.24*a;mb.rotation.x=1.02*a-.0;mb.position.y=mix(.175,.15,a);mb.scale.set(1+.05*a,1,1+.12*a);
  const ab=k>.04;pal.visible=dt.visible=gar.visible=uv.visible=ln.visible=lab.visible=ab;so1.visible=so2.visible=!ab||k<.3;ble.visible=k<.06;ble.scale.y=1.25*(1-sm(0,.06,k)*.8)+Math.sin(t*3+f)*.05;
  gar.scale.set(.12+.025*a,.04+.155*a,.1+.08*a);gar.position.set(0,-.03-.055*a,.03+.04*a);pg.visible=ab;pg.scale.copy(gar.scale).multiplyScalar(1.12);pg.position.copy(gar.position);pg.position.y+=.035*a;pg.position.z-=.058;uv.visible=k>.5;uv.position.y=-.045-.02*a;
  if(ab)lg.dobra(mix(.17,.68,Math.pow(a,1.5)),.088,.021,mix(.1,3.3,sm(.35,1,k))+.12*Math.sin(t*7)*a,.45*sm(.3,.95,k));
  ol.forEach(e=>{e.i.position.set(x*.024,y*.026,.032-Math.abs(x)*.006);e.lc.rotation.x=mix(-1.02,1.12,fe);e.lb.rotation.x=mix(.95,-.42,fe);e.i.visible=fe<.72;e.ri.visible=fe>.72;e.ri.scale.set(1+.08*a,mix(.45,.78,a),1);e.ri.rotation.z=-e.s*.24*a;e.e.scale.y=1-.14*a;e.so.rotation.z=PI/2-e.s*(.3-.72*a)+(e.s==c?.0:-.1)*mx;e.so.position.y=.535+Math.max(0,y)*.02*mx-.03*a+(e.s==c?0:.014)*mx;e.so.position.z=.293+.012*a;e.so.position.x=e.s*(.172-.022*a)});
  const tq=Math.pow(Math.max(0,Math.sin(t*1.3+f*2)),24)*Math.sin(t*34);oe.rotation.set(-.15-.6*a,c*.3+c*.45*a,c*(.24+.55*a+tq*.12));oc.rotation.set(.05+Math.sin(t*2.1+f)*.03+.5*a,0,c*(.42+Math.sin(t*1.7+f)*.03+.35*a));
  pal.scale.y=dt.scale.y=mix(.25,1,sm(.12,.4,k));rabo.rotation.y=Math.sin(t*mix(9,3,a)+f)*.2*mix(1,.35,a);rabo.rotation.z=Math.sin(t*mix(9,3,a)+f+.5)*.13*mix(1,.35,a);pl.rotation.x=Math.sin(t*2.3+f)*.05-.32;pl.rotation.z=Math.sin(t*2.9+f)*.08};
 pose();return{g,cab,hd,vive(t){P.t=t;pose()},boc(k,t=P.t){P.k=cl(k);P.t=t;pose()},olha(x,y){P.x=cl(x,-1,1);P.y=cl(y,-1,1);pose()}}};
/* versão leve para plateia: formas reaproveitadas, ~20 peças */
const CORESM=['#d58a3a','#3a2f2e','#f0dcb8','#8a5230','#b9b2ab','#e8a95c','#5f4636','#c56a2c','#f6efe4','#777f8c'],_cm={};
const caoM=(p,i=0,o={})=>{const G=_cm.g||(_cm.g={e:bo(1,18,14),o:folhaG(.14,.38,.05,.6,12,10),c:cap(.085,.34,4,10),cu:meiaG(1,18,8),cb:meiaG(-1,18,8),l:cap(.05,.13,5,10),a:ro(.075,.014,PI,14),t:ro(.225,.04,PI*2,22),d:con(.02,.06,8)});const g=gr(p,o.x||0,o.y||0,o.z||0);g.rotation.y=o.ry||0;g.scale.setScalar((o.s||1)*(.94+hs(i,3)*.12));const c0=o.cor||CORESM[i%10],f=o.fase??i*.73,pe=M(c0,.85),es=M(C(c0,'#1c0c06',.42),.85),cr=M(C(c0,'#fff6e4',i%10==8?.6:.78),.85),pt=M('#17100e',.15),bc=M('#fff',.25),ca=[-1,1].map(s=>hs(i,s+7)>.42);
 add(g,G.e,pe,0,.42,-.1,{s:[.34,.43,.36]});add(g,G.e,cr,0,.55,.1,{s:[.2,.3,.18]});const rb=gr(g,0,.22,-.4);add(rb,G.c,pe,.2,.22,0,{rz:-.8});for(const s of[-1,1]){add(g,G.e,pe,s*.26,.22,-.04,{s:[.18,.22,.25]});add(g,G.c,pe,s*.135,.32,.17);add(g,G.e,cr,s*.14,.07,.24,{s:[.1,.075,.13]})}
 add(g,G.t,M(['#e02b26','#2f8fe0','#ffc42e','#3fae5a','#8a63c0'][i%5],.5),0,.8,.04,{rx:PI/2-.1});
 const cab=gr(g,0,.86,.04),hd=gr(cab);add(hd,G.e,pe,0,.31,0,{s:[.42,.38,.37]});if(i%3==1)add(hd,G.e,es,.17,.38,.15,{s:[.17,.19,.2]});
 const ol=[-1,1].map(s=>{const e=gr(hd,s*.175,.36,.3);e.rotation.y=s*.3;const a=gr(e);add(a,G.e,bc,0,0,0,{s:[.1,.115,.06]});add(a,G.e,pt,-s*.008,0,.026,{s:[.076,.088,.045]});add(a,G.e,LUZ('#fff'),.02,.035,.066,{s:[.021,.024,.01]});const b=add(e,G.a,M(new T.Color(c0).getHSL({}).l<.25?'#f0dcc0':'#2a130a',.6),0,-.02,.075);return{a,b,s}});
 const fo=gr(hd,0,.2,.17);add(fo,G.cu,cr,0,-.01,.12,{s:[.18,.155,.23]});const mp=M('#c9525c',.6);add(fo,G.cb,mp,0,-.008,.12,{s:[.145,.03,.19]});add(fo,G.e,pt,0,.095,.325,{s:[.078,.058,.055]});const de=[-1,1].map(s=>add(fo,G.d,bc,s*.085,-.075,.25,{rx:PI}));
 const gar=add(hd,G.e,M('#4a0f18',.9),0,.1,.2,{s:[.13,.15,.1]}),mb=gr(hd,0,.17,.17);add(mb,G.cb,cr,0,0,.11,{s:[.145,.09,.2]});add(mb,G.cu,mp,0,-.002,.11,{s:[.136,.018,.19]});const l1=add(mb,G.l,M('#f0697c',.4),0,.035,.17,{rx:PI/2,s:[1.35,1,.5]}),l2=add(mb,G.e,l1.material,0,.07,.29,{s:[.066,.055,.028]});
 const or=[-1,1].map((s,j)=>{const e=gr(hd,s*(ca[j]?.3:.25),.56,-.02);add(e,G.o,es,0,ca[j]?.03:-.03,0,ca[j]?{rz:PI}:{});return{e,s,c:ca[j]}});
 const P={t:0,k:0};const pose=()=>{const{t,k}=P,a=k*k*(3-2*k),fe=k>.3||((t*.9+f)%3.3)<.13,m=1-a,on=k>.05;hd.rotation.set(-.42*a,Math.sin(t*.8+f)*.08*m,Math.sin(t*1.1+f)*.07*m);hd.position.y=Math.sin(t*2.1+f)*.008+.03*a;fo.rotation.x=-.24*a;mb.rotation.x=1.0*a;mp.color.set(on?'#c9525c':'#3a1a12');gar.visible=l1.visible=l2.visible=on;de.forEach(d=>d.visible=on);gar.scale.set(.13,.03+.15*a,.1+.08*a);gar.position.set(0,.17-.05*a,.2+.045*a);l2.rotation.x=-1.1*a;l2.position.y=.03+.05*a;
  ol.forEach(e=>{e.a.visible=!fe;e.b.visible=fe;e.a.scale.y=1-sm(.05,.3,k)*.7;e.b.rotation.z=-e.s*.25*a;e.b.scale.y=.55+.25*a});or.forEach(e=>e.e.rotation.set(e.c?.45*a:-.15-.6*a,0,e.s*(e.c?.3+.4*a:-.24-.55*a)));rb.rotation.z=Math.sin(t*9+f)*.25*(1-.7*a)};pose();return{g,cab,hd,vive(t){P.t=t;pose()},boc(k,t=P.t){P.k=cl(k);P.t=t;pose()}}};
/* O bebê que boceja antes de nascer: bebe(), ventre() e mae(). Tudo função pura do tempo. */
/* material macio com contorno de luz quente (como pele contra a luz); m.userData.rim ajusta a força */
const macio=(c,r=.6,o={},rim=.55,rc='#ffb27a')=>{const m=M(c,r,0,o),u={value:rim},k={value:new T.Color(rc)};m.userData.f=1;m.userData.rim=u;m.userData.r0=rim;m.envMapIntensity=.4;m.onBeforeCompile=s=>{s.uniforms.uRim=u;s.uniforms.uRc=k;s.fragmentShader='uniform float uRim;uniform vec3 uRc;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=uRc*uRim*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);')};m.customProgramCacheKey=()=>'macio';return m};
/* cabeça de bebê numa malha só: bochechas e queixo saem da própria esfera; o bocejo é um morph (sem emendas) */
const _cabeca=R0=>{const n=V(),G=(a,e,s,k)=>{const c=V(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));return Math.exp(-(n.distanceToSquared(c))/(2*s*s))*k},faz=k=>{const g=new T.SphereGeometry(1,96,72),p=g.attributes.position;for(let i=0;i<p.count;i++){n.fromBufferAttribute(p,i).normalize();const bo1=G(.68,-.42-.07*k,.27+.03*k,.13-.02*k)+G(-.68,-.42-.07*k,.27+.03*k,.13-.02*k),q=G(0,-.95,.3,.05+.05*k),oc=G(0,-.44,.2,.0-.05*k),r=R0*(1+bo1+q+oc),d=G(0,-.95,.42,1)*.13*k;p.setXYZ(i,n.x*r*(1-.03*k*G(0,-.6,.6,1)),n.y*r-d,n.z*r)}g.computeVertexNormals();const m=g.attributes.normal,w=97;for(let j=0;j<=72;j++){const A=j*w,B=A+96;n.set(m.getX(A)+m.getX(B),m.getY(A)+m.getY(B),m.getZ(A)+m.getZ(B)).normalize();m.setXYZ(A,n.x,n.y,n.z);m.setXYZ(B,n.x,n.y,n.z)}return g};const g=faz(0),h=faz(1);for(const c of['position','normal']){const x=h.attributes[c].array,y=g.attributes[c].array;for(let i=0;i<x.length;i++)x[i]-=y[i]}g.morphAttributes={position:[h.attributes.position],normal:[h.attributes.normal]};g.morphTargetsRelative=true;return g};
/* osso elástico entre dois pontos */
const _cima=V(0,1,0),osso=(p,r0,r1,m)=>{const q=add(p,cy(r1,r0,1,20),m),a1=add(p,bo(r0,18,14),m),b1=add(p,bo(r1,18,14),m);return(a,b)=>{const d=b.clone().sub(a),l=d.length();q.position.copy(a).add(b).multiplyScalar(.5);q.scale.set(1,l,1);q.quaternion.setFromUnitVectors(_cima,d.divideScalar(l||1));a1.position.copy(a);b1.position.copy(b)}};
const bebe=(p,o={})=>{const q={x:0,y:0,z:0,s:1,ry:0,fase:0,pele:'#e09468',cab:'#5a3220',manta:'#ffe0bd',...o},g=gr(p,q.x,q.y,q.z);g.scale.setScalar(q.s);g.rotation.y=q.ry;
 const pele={emissive:'#c8452a',emissiveIntensity:.1},pe=macio(q.pele,.58,pele),ma=macio(q.manta,.92,{emissive:'#ff9a6a',emissiveIntensity:.06},.4),ma2=macio(C(q.manta,'#f2a58c',.45),.9,{},.35),ca=macio(q.cab,.75,{},.3),li=macio('#d2705c',.45,{},.1);
 /* cabeça: rubor pintado na própria pele */
 const R0=.62,hx=pin(1024,512,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);const mancha=(a,e,r,c,al)=>{const X=(.25+a/(PI*2))*w,Y=(.5-e/PI)*h,k=r/(PI*2)*w;x.save();x.translate(X,Y);const d=x.createRadialGradient(0,0,0,0,0,k);d.addColorStop(0,`rgba(${c},${al})`);d.addColorStop(.45,`rgba(${c},${al*.62})`);d.addColorStop(1,`rgba(${c},0)`);x.fillStyle=d;x.fillRect(-k,-k,2*k,2*k);x.restore()};for(const s of[-1,1])mancha(s*.68,-.34,.4,'255,128,112',.68);mancha(0,-.12,.16,'255,140,115',.5)});
 const cor=gr(g),cab=gr(g,0,0,-.04),pc=macio(q.pele,.55,{map:hx,...pele}),hd=gr(cab,0,.52,.08);const cara=add(hd,_cabeca(R0),pc);
 const nf=(a,e,r=R0,pai=hd)=>{const n=gr(pai,Math.sin(a)*Math.cos(e)*r,Math.sin(e)*r,Math.cos(a)*Math.cos(e)*r);n.rotation.order='YXZ';n.rotation.set(-e,a,0);return n};
 const cq=macio(C(q.pele,'#ff7f6c',.13),.55,pele);const orl=[];
 for(const s of[-1,1]){const e=nf(s*1.52,-.08,R0*.99);orl.push(e);add(e,bo(.13,18,14),pe,0,0,0,{s:[.55,1,.8]});add(e,bo(.075,14,12),cq,s*-.05,0,.06,{s:[.6,1,.6]})}
 const nz=nf(0,-.13,R0);add(nz,bo(.062,18,14),cq,0,0,.02,{s:[1.15,.85,.9]});
 /* olhinhos fechados: arco ‿ com três cílios */
 const ol=[-1,1].map(s=>{const e=nf(s*.4,.02,R0+.014);add(e,bo(.13,22,16),pe,0,.012,-.075,{s:[1.05,.85,.7]});const a=gr(e,0,.045,.022);a.rotation.x=.12;add(a,new T.TorusGeometry(.105,.0145,10,30,PI*.84),ca,0,0,0,{rz:PI*1.08});for(let i=0;i<3;i++){const h=PI*1.5+s*(.42+i*.36);add(a,cap(.009,.036,4,8),ca,Math.cos(h)*.125,Math.sin(h)*.125,.006,{rz:h-PI/2})}return a}),so=[-1,1].map(s=>{const e=nf(s*.4,.36,R0+.002),b=gr(e);add(b,new T.TorusGeometry(.17,.012,8,22,PI*.34),ca,0,-.165,0,{rz:PI*.33});return{b,s}});
 /* fiapo de cabelo */
 const fio=gr(hd,0,R0-.02,.1),esp=[];for(let i=0;i<=22;i++){const u=i/22,a=u*PI*2.3,r=.15*(1-u*.62);esp.push([.02+Math.sin(a)*r*.9,.02+.24*Math.min(1,u*2.2)+(-Math.cos(a)+1)*r*.35,.02+u*.05])}tubo(fio,esp,.019,ca,60,8);tubo(fio,[[-.03,0,0],[-.1,.09,.03],[-.19,.1,.07]],.013,ca,20,7);tubo(fio,[[.03,0,-.01],[.12,.06,.03],[.2,.03,.08]],.011,ca,20,7);
 /* boquinha */
 const bq=nf(0,-.44,R0),sor=add(bq,ro(.062,.0125,PI*.8,24),li,0,.045,.012,{rz:PI*1.1}),ab=gr(bq),fu=add(ab,bo(.125,32,24),macio('#5c1420',.9,{emissive:'#3a0810',emissiveIntensity:.35},0),0,0,-.005,{s:[1,1,.34]}),la=add(ab,ro(.125,.02,PI*2,48),li,0,0,.032),ln=add(ab,bo(.082,24,18),macio('#ef7f86',.4,{},0),0,-.058,.018,{s:[1,.62,.5]});for(const x of[fu,la,ln])x.castShadow=false;
 /* corpinho de macacão clarinho, encolhido */
 add(cor,bo(.5,40,30),ma,0,-.46,-.1,{s:[.98,1.02,.9]});add(cor,ro(.25,.06,PI*2,36),ma2,0,-.03,-.02,{rx:PI/2+.12});for(let i=0;i<3;i++)add(cor,bo(.027,12,10),ma2,0,-.2-i*.13,.335+[0,.022,.02][i]);
 for(const s of[-1,1]){const co=osso(cor,.21,.175,ma),pn=osso(cor,.17,.12,ma),J=V(s*.44,-.52,.5),F=V(s*.2,-.84,.6);co(V(s*.24,-.74,.02),J);pn(J,F);add(cor,ro(.105,.035,PI*2,26),ma2,s*.165,-.875,.62,{ry:s*-.75,rx:.6});const f=gr(cor,s*.12,-.905,.66);f.rotation.set(.25,s*-.25,s*.5);add(f,bo(.115,22,16),pe,0,0,.02,{s:[.86,.78,1.2]});for(let i=0;i<5;i++)add(f,bo([.046,.036,.033,.03,.027][i],12,10),cq,s*(-.066+i*.034),.045-Math.abs(i-1)*.006,.135-i*.012)}
 /* braços: o esquerdo (da tela, à direita) leva a mãozinha ao rosto */
 const br=[-1,1].map(s=>{const a=osso(cor,.125,.11,ma),b=osso(cor,.11,.085,ma),pu=add(cor,ro(.078,.026,PI*2,22),ma2),m=gr(cor);add(m,bo(.105,22,16),pe,0,0,0,{s:[1,.95,.85]});for(let i=0;i<4;i++)add(m,cap(.031,.045,6,10),pe,-.057+i*.038,.075-Math.abs(i-1.5)*.008,.055,{rx:.85});add(m,cap(.03,.05,6,10),pe,-s*.085,.0,.06,{rz:s*.6,rx:.4});return{m,s,f(O,E,H){a(O,E);b(E,H);const d=H.clone().sub(E).normalize();pu.position.copy(H).addScaledVector(d,-.07);pu.quaternion.setFromUnitVectors(V(0,0,1),d);m.position.copy(H).addScaledVector(d,.035)}}});
 const X={g,cab,hd,vive(t){const f=t+q.fase*3.1;X.t=t;g.position.set(q.x+Math.sin(f*.55)*.035*q.s,q.y+Math.sin(f*.8)*.055*q.s,q.z);g.rotation.z=.05+Math.sin(f*.47)*.05;g.rotation.x=Math.sin(f*.4)*.03;cor.scale.set(1+Math.sin(f*1.5)*.006,1,1+Math.sin(f*1.5)*.016);fio.rotation.z=Math.sin(f*1.1)*.12;X.boc(X.k||0,t)},
  boc(k,t=X.t||0){k=cl(k);X.k=k;const a=sm(0,1,k),f=t+q.fase*3.1,on=k>.02;cab.rotation.set(.1-.24*a+Math.sin(f*.9)*.012,Math.sin(f*.35)*.05*(1-a),.09-.05*a);
   sor.visible=!on;ab.visible=on;ab.scale.set(.42+.64*a,.2+1.0*a,1);ab.position.set(0,-.05*a,.012+.006*a);ln.position.y=-.058+.008*Math.sin(t*5)*a;
   cara.morphTargetInfluences[0]=a;
   so.forEach(({b,s})=>{b.position.y=.075*a;b.rotation.z=-s*.2*a});ol.forEach(e=>e.scale.set(1+.06*a,1-.38*a,1));
   br[0].f(V(-.38,-.17,.02),V(-.55,-.48,.24),V(-.2,-.33+.03*a,.5));br[0].m.rotation.set(.1,.3,-.7);
   const H=V(.5,.0,.52).lerp(V(.36,.1,.66),a);br[1].f(V(.38,-.17,.02),V(.64,-.42+.04*a,.26),H);br[1].m.rotation.set(-.1,-.35,.25+.35*a);return X},
  /* 1 = vulto escuro contra a luz, 0 = normal */
  sil(v){v=cl(v);X.v=v;const e=Math.max(1-v,.001);fio.scale.setScalar(e);orl.forEach(o=>o.scale.setScalar(e));cab.position.y=-.2*v;cab.scale.setScalar(1-.1*v);g.traverse(({material:m})=>{if(!m||!m.isMeshStandardMaterial)return;const u=m.userData;if(u.cordao){m.transparent=v>0;m.opacity=1-v;return}u.c0??=m.color.clone();u.e0??=m.emissive.clone();u.i0??=m.emissiveIntensity;u.v0??=m.envMapIntensity;m.color.copy(u.c0).multiplyScalar((1-v)**1.6);m.emissive.copy(u.e0).multiplyScalar(u.i0).lerp(new T.Color('#2a080b'),v);m.emissiveIntensity=1;m.envMapIntensity=u.v0*(1-v);m.metalness=v;m.roughness=mix(u.ro??=m.roughness,1,v);if(u.rim)u.rim.value=u.r0*(1-v)});return X}};
 X.boc(0,0);return X};
/* dentro da barriga. o: {x,y,z (centro = bebê), bebe (o cordão acompanha), n bolhinhas}. Já se anima sozinho; luz(v) 0..1.3 */
const ventre=(S,o={})=>{const c=[o.x||0,o.y||0,o.z||0],s=o.s||1,g=gr(S.s,...c);S.s.background=new T.Color('#5a1a1c');
 S.luz({sol:'#ffe3c4',si:1.9,hc:'#ffd9bd',hg:'#c2504a',hi:1.15,e:.4,x:1,d:[-28,46,60],raio:3*s,foco:c});
 const u={t:{value:0},l:{value:1}};const e=new T.Mesh(new T.SphereGeometry(16*s,48,36),new T.ShaderMaterial({side:1,depthWrite:false,fog:false,uniforms:u,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 p;uniform float t,l;void main(){vec3 n=normalize(p);float w=sin(n.x*3.1+t*.22+sin(n.y*4.+t*.17)*.8)*sin(n.y*3.7-t*.16+n.x*1.3);float d=acos(clamp(dot(n,normalize(vec3(.0,.10,-1.))),-1.,1.))+w*.045;
vec3 k=mix(vec3(1.,.80,.56),vec3(.98,.50,.31),smoothstep(0.,.36,d));k=mix(k,vec3(.80,.24,.21),smoothstep(.26,.72,d));k=mix(k,vec3(.36,.07,.10),smoothstep(.62,1.25,d));
float r=sin(d*13.-t*.25+w*2.2)*.5+.5;k*=1.+(r-.5)*.07*smoothstep(.12,.5,d);gl_FragColor=vec4(pow(k,vec3(1.9))*(.25+.9*l),1.);
#include <colorspace_fragment>
}`}));g.add(e);
 const tr=new T.PointLight('#ffb070',26*s*s,0,2),fr=new T.PointLight('#ffd9c0',5*s*s,0,2);tr.position.set(.5*s,1.5*s,-2.2*s);fr.position.set(1.7*s,-.5*s,3*s);g.add(tr,fr);
 const h=brilho(g,0,.25*s,-2.2*s,5.6*s,'#ffb06a',.42),h2=brilho(g,0,.2*s,-2.6*s,9*s,'#ff7a50',.25);
 /* cordão: fita macia que sai da barriguinha e some na luz */
 const cg=o.bebe?gr(o.bebe.g):gr(g);if(!o.bebe)cg.scale.setScalar(s);if(o.cordao!==0){const mc=macio('#f3b3a0',.5,{emissive:'#ff7a5a',emissiveIntensity:.12},.5);mc.userData.cordao=1;const k=curva([[-.2,-.5,.2],[-.62,-.72,.3],[-1.02,-.5,.05],[-1.0,-.02,-.3],[-1.28,.4,-.6],[-1.05,.95,-1.0],[-1.5,1.5,-1.5],[-1.2,2.4,-2.2],[-1.9,3.6,-3]]),N=160,L=[[],[]];for(let i=0;i<=N;i++){const w=i/N,P=k.getPointAt(w),a=w*46;for(const j of[0,1])L[j].push(P.clone().add(V(Math.cos(a+j*PI),Math.sin(a+j*PI)*.6,Math.sin(a+j*PI)).multiplyScalar(.03)))}L.forEach(l=>tubo(cg,l,.043,mc,320,10))}
 /* bolhinhas lentas */
 const tx=pin(128,128,x=>{const a=x.createRadialGradient(64,64,30,64,64,60);a.addColorStop(0,'rgba(255,240,225,.05)');a.addColorStop(.78,'rgba(255,235,215,.3)');a.addColorStop(.93,'rgba(255,245,232,.9)');a.addColorStop(1,'rgba(255,240,225,0)');x.fillStyle=a;x.beginPath();x.arc(64,64,61,0,7);x.fill();x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.ellipse(45,42,9,6,-.7,0,7);x.fill()}),B=[];
 for(let i=0;i<(o.n??26);i++){const r=hs(i,3),b=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,opacity:0,fog:false})),z=i%4==0?mix(.7,1.5,hs(i,5)):mix(-2.4,-.5,hs(i,5)),lado=hs(i,6)<.5?-1:1;b.userData={x:z>0?lado*mix(.85,1.3,hs(i,7)):lado*mix(.3,2.3,hs(i,7)),y:hs(i,8),z,v:mix(.018,.045,hs(i,9)),r:mix(.035,.13,r*r),f:hs(i,10)*6.28};g.add(b);B.push(b)}
 const X={g,cordao:cg,luz(v){X.v=v;u.l.value=v;tr.intensity=26*s*s*v;fr.intensity=5*s*s*(.3+.7*v);h.material.opacity=.42*v;h2.material.opacity=.25*v;return X},
  vive(t){u.t.value=t;const pu=1+.035*Math.sin(t*2.1);h.scale.setScalar(5.6*s*pu);cg.rotation.z=Math.sin(t*.6)*.02;B.forEach(b=>{const d=b.userData,w=(d.y+t*d.v)%1;b.position.set((d.x+Math.sin(t*.7+d.f)*.06)*s,mix(-2.4,2.6,w)*s,d.z*s);b.scale.setScalar(d.r*2*s*(1+.05*Math.sin(t*2+d.f)));b.material.opacity=.8*sm(0,.12,w)*(1-sm(.85,1,w))})}};
 S.anim.push(t=>X.vive(t));X.vive(0);return X};
/* mãe grávida, de vestido, mãos na barriga. luz(v) acende a barriga por dentro */
const mae=(p,o={})=>{const c={pele:'#b8754a',cab:'#2a1710',corte:'longo',roupa:'#ee8f7c',tenis:'#fff1dc',fase:.4,...o};c.calca=c.pele;const q0=pessoa(p,c),nh=q0.hd.children.length,q=bocejador(q0,{pele:c.pele,incl:-.1}),[bg,bx0,...lg]=q.hd.children.slice(nh),t2=q.tor,ve=macio(c.roupa,.85,{},.12,'#ffd9b8'),cl2=macio(C(c.roupa,'#fff',.62),.85,{},.1);
 /* saia: cai solta por cima da barriga */
 const sg=tor([[.30,.62],[.36,.45],[.385,.25],[.42,.02],[.47,-.22],[.53,-.46],[.575,-.62],[.555,-.63],[.5,-.46]],64),a=sg.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),w=Math.atan2(z,x),b=sm(-.7,.05,y)*(1-sm(.1,.6,y)),fr=Math.max(0,Math.sin(w)),pr=1+.035*Math.sin(w*11)*sm(0,-.6,y);a.setXYZ(i,x*pr*.98,y,z*pr*.88+fr*(.2*b+.1*sm(.2,-.5,y)))}sg.computeVertexNormals();const sa=add(t2,sg,ve);ve.side=2;
 const uL={value:0},vb=M(c.roupa,.85);vb.userData.f=1;vb.envMapIntensity=.45;vb.onBeforeCompile=s=>{s.uniforms.uL=uL;s.fragmentShader='uniform float uL;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat fc=clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=uL*(vec3(1.,.36,.13)*pow(fc,1.5)*.6+vec3(1.,.62,.28)*pow(fc,6.)*.42);')};vb.customProgramCacheKey=()=>'barriga';
 const ba=gr(t2,0,.27,.27);add(ba,bo(.44,48,36),vb,0,0,0,{s:[1,1.02,.98]});
 const fx=add(t2,ro(.335,.03,PI*2,48),cl2,0,.73,.03,{rx:PI/2+.1,s:[1.05,.92,1]});for(const k of[-1,1]){add(t2,bo(.085,18,12),cl2,k*.08,.755,.335,{s:[1,.62,.4],rz:k*.45})}add(t2,bo(.036,12,10),cl2,0,.755,.365);add(t2,ro(.15,.035,PI*2,32),cl2,0,.86,.01,{rx:PI/2});
 const lz=new T.PointLight('#ff9a50',0,4,1.6);lz.position.set(0,.45,1.05);t2.add(lz);const h=brilho(ba,0,0,.62,.001,'#ff9a55',.5);h.material.depthTest=true;
 /* mão no alvo (ombro, cotovelo, mão) */
 const dn=V(0,-1,0),poe=(i,A,polo)=>{const b=q.bra[i],O=b.o.position,l1=.42,l2=.4,d=A.clone().sub(O),L=Math.min(d.length(),l1+l2-.005);d.normalize();const ca=(l1*l1+L*L-l2*l2)/(2*l1*L),n=polo.clone().addScaledVector(d,-polo.dot(d)).normalize(),E=O.clone().addScaledVector(d,l1*ca).addScaledVector(n,l1*Math.sqrt(Math.max(0,1-ca*ca))),F=O.clone().addScaledVector(d,L);b.o.quaternion.setFromUnitVectors(dn,E.clone().sub(O).normalize());const v=F.sub(E).normalize().applyQuaternion(b.o.quaternion.clone().invert());b.c.quaternion.setFromUnitVectors(dn,v)};
 const ci=M(c.cab,.7);for(const z of q.hd.children)if(z.geometry?.parameters?.radius==.56){z.rotation.x=-.6;z.scale.set(1.02,1.02,1.03);add(z,ro(.532,.036,PI*2,60),ci,0,.02,0,{rx:PI/2})};q.olhos.forEach(({e:ve0,s,so})=>{ve0.visible=false;const e=gr(q.hd,s*.185,.06,.405);e.rotation.y=s*.28;add(e,bo(.125,24,18),M(c.pele,.6),0,.01,-.005,{s:[1,.95,.62]});const a=gr(e,0,.045,.068);a.rotation.x=.18;add(a,new T.TorusGeometry(.1,.0135,10,28,PI*.8),ci,0,0,0,{rz:PI*1.1});for(let i=0;i<3;i++){const h=PI*1.5+s*(.45+i*.34);add(a,cap(.009,.04,4,8),ci,Math.cos(h)*.122,Math.sin(h)*.122,0,{rz:h-PI/2})}so.scale.set(.62,1,.6);so.position.z=.435;add(q.hd,cap(.12,.26),ci,s*.475,.14,-.03,{rz:s*.18})});
 if(o.flor!==0){const f=gr(q.hd,.4,.33,.3);f.rotation.set(-.3,.75,0);for(let i=0;i<5;i++)add(f,bo(.055,14,10),cl2,Math.cos(i*1.257)*.07,Math.sin(i*1.257)*.07,0,{s:[1,1,.5]});add(f,bo(.04,12,10),M(AM,.6),0,0,.03)}
 q.sono=1;q.boca('sorri');const vv=q.vive.bind(q),bb=q.boc.bind(q);let kk=0;
 const pose=t=>{const r=Math.sin(t*1.9)*.008,ac=Math.sin(t*1.1);poe(0,V(-.24,.44+.012*ac,.63+r),V(-1,-.9,-.2));poe(1,V(.3,.2-.02*ac,.6+r),V(1,-.2,-.35));q.cab.rotation.set(mix(.24,-.02,sm(0,1,kk)),0,.07+Math.sin(t*.7)*.025);ba.scale.setScalar(1+r*1.4)};
 q.vive=t=>{vv(t);q.quad.rotation.z=Math.sin(t*.7)*.018;q.boc(kk,t)};q.boc=(k,t=0)=>{kk=cl(k);bb(kk,t);const a=q.ab;bg.scale.set(.46+.28*a,.16+.68*a,1);bg.position.y=-.19-.09*a;bx0.position.y=-.33-.12*a;lg.forEach(z=>z.visible=false);pose(t);return q};
 q.luz=(v,t=0)=>{const w=v*(1+.05*Math.sin(t*2.1));uL.value=w;lz.intensity=.55*w;h.scale.setScalar(.001+1.9*Math.min(1,v*1.5));h.material.opacity=.3*w;return q};q.barriga=ba;q.luz(0);q.vive(0);return q};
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
/* ================= PARTE E: 40.0 a 50.35 ================= */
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
/* fala: troca de forma de boca por sílaba [tempo,forma] */
const diz=(q,t,L,fim='sorri')=>{let b=fim;for(const[a,f]of L)if(t>=a)b=f;q.boca(b)};
/* encosta a ponta do indicador no alvo: dir = para onde o dedo aponta, pal = lado da palma, rec = quanto recua */
const toca=(m,s,k,A,dir,pal,rec)=>{orienta(m,dir,pal);const d=V(...dir).normalize(),p=V(s*.335,1.74,0).multiplyScalar(k).applyQuaternion(m.quaternion);m.position.set(...A).sub(p).addScaledVector(d,-rec)};

/* ---------- 1. caiu em qual fase? painel gigante, o herói despenca no 3 ---------- */
cena(40.0,41.95,S=>{semente(501);S.est('#3a55f0',{cor2:'#131a78',chao:0,raio:4.5,foco:[0,1.8,0],d:[18,50,64],si:2.6});const p=S.s;raios(S,'#ffffff',.08,-7,2.6);
 const LG=.79,Y0=.93,A=[1.86,1.30,.68,1.30,1.86],bt=(x,y,w,h,c)=>{const g=gr(p,x,y,0),m=viva(c),b=add(g,blocoG(w,h,1.2,.2,.09),m,0,h/2,-.1),m2=viva(c,.5);add(g,blocoG(w-.17,h-.17,.12,.16,.05),m2,0,h/2,.52);return{g,m,m2,h}};
 const B=A.map((h,i)=>{const b=bt((i-2)*LG,Y0,LG-.05,h,FC6[i]);b.n=placa(b.g,String(i+1),0,[1.18,.83,.33,.83,1.18][i],.64,[.92,.8,.62,.8,.92][i],{fixa:1,cor:'#fff'});return b});
 const F=bt(0,.44,LG*5-.05,.46,'#ffb400'),E=bt(0,-.05,LG*5-.05,.46,'#ff4f9a');placa(F.g,'FINAL',.0,.23,.64,.42,{fixa:1,cor:'#fff'});placa(E.g,'ESCAPEI',0,.23,.64,.42,{fixa:1,cor:'#fff'});const st=add(F.g,estrG(.14,.1),emis('#ffffff',.5),-.98,.23,.66),st2=add(F.g,estrG(.14,.1),emis('#ffffff',.5),.98,.23,.66);
 const q=firme(bocejador(gente(p,{z:.05})));q.senta(1);const so=sopro(p,0,2.75,-.75,'#ffe9a0');
 const cf=[];for(let i=0;i<16;i++)cf.push([add(p,estrG(1,.2),viva(['#ffc42e','#ffffff','#ff7ab0'][i%3],1.2),0,0,0),i*2.4,rr(.9,1.6),R()*6]);const po=[];for(let i=0;i<8;i++)po.push([fumo(p,0,0,0,.3,'#fff3c8',.6),i*PI/4]);
 /* mãos: [lado, escala, alvo, direção, palma, chegada, pele, manga, botão] */
 const M5=[[1,.46,[-1.26,1.62,.62],[.8,.12,-.58],[.1,-.75,-.6],.66,'#8d5a3b','#ffc42e',B[0]],[-1,.46,[1.26,1.62,.62],[-.8,.12,-.58],[-.1,-.75,-.6],.86,'#f0c19c','#22b8d6',B[4]],[1,.6,[-1.42,.66,.62],[.12,.86,-.5],[0,-.5,-.86],1.04,'#e2b08a','#3fcf6a',F],[-1,.6,[1.38,.16,.62],[-.12,.86,-.5],[0,-.5,-.86],1.22,'#6f432a','#ff9a2a',E]].map(a=>{const m=maoG(p,{s:a[1],lado:a[0],pele:a[6],manga:a[7]});add(m,cy(.5,.62,4,30),M(a[7],.85),0,-4.4,0,{s:[1,1,.9]});m.f([.03,.95,1,1],.1,1,0);return[m,a]});const K=kam(S,{mao:.8});
 return t=>{const T0=.27,b2=t-T0,afu=.13*mola(t,T0-.01,.42),imp=t>T0?Math.exp(-b2*8):0;
  const ap=M5.map(([m,a])=>{const e=sm(a[5]-.3,a[5],t),u=(t-a[5])/.3,to=u>0?(u<1?1:.5+.5*Math.cos((u-1)*PI*2)):0;/* aperta, solta, aperta de novo */const pr=t<a[5]?0:to;toca(m,a[0],a[1],[a[2][0],a[2][1],a[2][2]-.1*pr],a[3],a[4],2.4*(1-e)*(1-e)+.13*(1-pr)*sm(0,.05,t-a[5]));m.visible=e>.01;return[a[8],pr]});
  [...B,F,E].forEach((b,i)=>{let pr=0;for(const[x,v]of ap)if(x===b)pr=v;const on=mola(t,-.22+.035*i,.36),d=i<5?Math.abs(i-2):1.5,pu=t>T0?.16*Math.exp(-Math.max(0,b2-.045*d)*7)*Math.sin(Math.max(0,b2-.045*d)*22)*(d?1:0):0;
   b.g.scale.set(on*(1+.03*pr),on*(1+pu/b.h*.7-.03*pr),1);b.g.position.z=-.1*pr;b.m.emissiveIntensity=.09+.3*pr;b.m2.emissiveIntensity=.25+.5*pr;if(i==2){const s=1-.17*mola(t,T0-.01,.42);b.g.scale.set(on*(1+.06*imp),on*s,1);b.m2.emissiveIntensity=.25+.5*sm(T0,T0+.08,t)*(.7+.3*Math.sin(t*9))}else if(i<5)b.g.rotation.z=treme(t,T0+.03*d,.05*Math.sign(i-2),24,6)});
  st.rotation.z=t*2.2;st2.rotation.z=-t*2.2;
  const topo=Y0+A[2]-afu,cai=cl((t+.08)/(T0+.08)),y0=t<T0?mix(2.6,0,cai*cai):0,sq=t<T0?-.12*sm(0,.2,t):.3*Math.exp(-b2*7)*Math.cos(b2*24),k=sm(.62,1.12,t)*(1-.05*Math.sin(cl((t-1.2)/.7)*PI*3)**2),Z=.78;q.cab.scale.setScalar(1.4);
  q.g.position.set(0,topo-.80*Z+y0+.02*k,.05);q.g.scale.set(Z*(1+sq*.4),Z*(1-sq*.6),Z*(1+sq*.4));
  q.vive(t+.3);q.boca(t<T0?'aberta':'o');q.olha(0,t<T0?-.7:.05);q.cenho(t<T0?-1:-.3);q.segura(0,t);q.malandro(0);q.susto(t<T0?1:1-sm(.45,.7,t));q.ri(0);q.boc(k,t);q.hd.rotation.z=.05*Math.sin(t*5)*(1-k)+.07*Math.sin(t*3.2)*k;q.hd.rotation.y=.05*Math.sin(t*3);q.hd.rotation.x+=treme(t,T0,.25,26,7)+.06*k;
  q.per.forEach((e,i)=>{const c=t<T0?.4*Math.sin(t*30+i*2):treme(t,T0,.35,20,5)+.12*Math.sin(t*6+i*PI);e.o.rotation.x=-1.5+c*.5;e.j.rotation.x=1.25-c;e.o.rotation.z=e.s*.5});
  const br=t<T0?2.4+.3*Math.sin(t*40):mix(1.0+treme(t,T0,.6,20,6),1.75,k),c2=t<T0?.2:mix(-.35,1.9+.08*Math.sin(t*8),k);q.braco(0,br,mix(.3,.1,k),.1,c2);q.braco(1,br,mix(.3,.1,k),.1,c2);so(cl((t-.95)/.95));
  cf.forEach(([o,a,r,f])=>{const u=cl(b2/.7);o.visible=u>0&&u<1;const w=1-Math.exp(-u*3.4);o.position.set(Math.cos(a)*r*w,topo+.2+Math.abs(Math.sin(a))*r*w-u*u*.8,.55);o.scale.setScalar(.13*(1-u*u)+1e-4);o.rotation.set(0,.5*Math.sin(t*5+f),f+t*5)});po.forEach(([o,a])=>{const u=cl(b2/.5);o.visible=u>0&&u<1;o.position.set(Math.cos(a)*(.4+u*.7),topo+.05+u*.12,Math.sin(a)*.3+.5);o.scale.setScalar(.3+.5*u);o.material.opacity=.55*(1-u)});
  const z=mix(5.8,5.5,sm(.1,1.95,t)),h=treme(t,T0,.09);K([.09*Math.sin(t*1.8-.6),2.1+h,z],[0,2.04+h,0])}});
hud(40.28,41.9,'QUAL FASE?',{y:-90,s:190,cor:'#ffffff'});hud(41.05,41.9,'COMENTA!',{y:75,s:190,cor:AM});

/* ---------- 2. manda para quem dorme em reunião ---------- */
cena(41.95,43.95,S=>{semente(505);S.est('#a9d8d2',{cor2:'#5f9fa6',chao:0,raio:5,foco:[0,2,-.5],si:2.5,hi:.9});const p=S.s;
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
  const ar=sm(-.06,.12,t);mh.position.set(mix(-.34,-.28,ar)-.25*sm(.2,.4,t),mix(1.42,1.62,ar)-1.3*sm(.2,.4,t),2.08);orienta(mh,[mix(-.1,-.25,ar),1,mix(.35,-.5,ar)],[.15,.4,-1]);mh.f([.5-.4*ar,.5-.42*ar,.5-.4*ar,.55-.4*ar],.6,.2,.2);mh.visible=t<.45;
  const w1=(1-u)**2,w2=2*u*(1-u),w3=u*u;cel.position.set(w1*-.27+w2*-.62+w3*-.56,w1*1.93+w2*2.6+w3*1.80,w1*2.02+w2*1.5+w3*.98);cel.position.y+=Math.abs(treme(t,L,.11,15,7));cel.rotation.set(mix(.1,-PI*2-.16,u),mix(.2,PI*2+.42,u),mix(.15,.06,u)+treme(t,L,.22,30,7)+(pq>.35?.02*Math.sin(t*60)*Math.exp(-(pq-.35)*4):0));cel.scale.setScalar(mix(.2,.235,u));
  lu.intensity=.5*ac+.6*k;{const w=cl((t-.74)/.8);sg.position.set(mix(-.5,-.02,w),mix(1.85,2.1,w),1.05);sg.scale.setScalar(.22);so(w)}
  /* colega: pesca, leva susto, olha, contagia */
  const no2=.28*Math.sin(cl((t+.25)/.8)*PI/2)*(1-ac);q.vive(t);q.boca(t<L?'reta':'o');q.pal(mix(.8+.12*Math.sin(t*7),0,ac)*(1-k));q.olha(-.75*sm(L+.05,L+.2,t)*(1-k),-.8*sm(L+.05,L+.2,t)*(1-k));q.cenho(-.35);q.segura(0,t);q.malandro(0);q.susto(.85*ac*(1-sm(L+.18,.98,t)));q.ri(0);q.boc(k,t);
  q.hd.rotation.x+=no2+.16*sm(L+.05,L+.22,t)*(1-k)-.2*Math.exp(-Math.max(0,pq)*9)*ac;q.hd.rotation.z=mix(.22+.04*Math.sin(t*4),-.04,ac)+.06*k;q.hd.rotation.y=-.04-.22*sm(L+.05,L+.25,t)*(1-k);q.g.position.y=-.12+.12*Math.exp(-Math.max(0,pq)*8)*ac*Math.cos(pq*16)-.05*(1-ac);q.g.rotation.z=.05*(1-ac);
  q.braco(0,.35,.75,1.3,-.75);q.braco(1,.35,.75,1.3,-.75);
  ch.vive(t+1);ch.boca('reta');ch.cenho(.7);ch.olha(-.6,.1);ch.boc(0,t);ch.hd.rotation.y=-.1+.08*Math.sin(t*3);ch.hd.rotation.x+=.05*Math.sin(t*9);ch.braco(0,1.55+.07*Math.sin(t*8),.25,.05,.1);ch.braco(1,.15,.1,1.1);
  zz.forEach((o,i)=>{const w=(t*1.1+i/3)%1;o.position.set(.42+w*.12+.04*Math.sin(w*9),2.62+w*.36,.5);o.pop(Math.sin(PI*w)*(1-ac))});vp.forEach((o,i)=>{const w=(t*.7+i/3)%1;o.position.set(Math.sin(w*6+i)*.05,.35+w*.45,0);o.scale.setScalar(.12+w*.2);o.material.opacity=.4*Math.sin(PI*w)});
  K([.05*Math.sin(t),2.36+treme(t,L,.05),mix(3.3,2.72,sm(.2,1.75,t))],[0,mix(2.12,2.13,sm(.3,1.7,t))+treme(t,L,.05),0])}});
hud(42.05,43.9,'MANDA PRA QUEM',{y:-90,s:190,cor:'#ffffff'});hud(42.25,43.9,'DORME EM REUNIÃO',{y:75,s:190,cor:AM});

/* ---------- 3. sem avisar ---------- */
cena(43.95,44.8,S=>{semente(506);S.est('#3a2a8c',{cor2:'#080418',sol:'#ffe2bc',si:2.7,hc:'#8f9cff',hg:'#3a2060',hi:.7,x:1.02,d:[-34,40,50],raio:3,foco:[0,2.3,0]});const p=S.s,q=firme(bocejador(gente(p,{})));const m=maoG(p,{s:.3,lado:-1,manga:0});const ri=new T.PointLight('#5fa8ff',5,6,1.5);ri.position.set(1.4,2.9,-.7);p.add(ri);const K=kam(S,{mao:.8});
 return t=>{const e=mola(t,-.1,.34);q.vive(t+.25);q.boca('sorri');q.olha(.02+.1*Math.sin(t*4),.05);q.cenho(0);q.segura(0,t);q.malandro(1);q.susto(0);q.ri(.0);q.boc(0,t);q.pal(0);const pc=sm(.42,.5,t)*(1-sm(.6,.68,t));q.hd.rotation.x+=.05-.03*pc;q.hd.rotation.z=.12*e+.02*Math.sin(t*6);q.hd.rotation.y=-.1;
  if(pc>0)q.pal(pc*.0);m.position.set(mix(.45,-.015,e),(mix(1.0,1.72,Math.min(e,1.02))+.045*sm(.05,.35,t))+.01*Math.sin(t*12),mix(.95,.68,e));orienta(m,[-.12,1,-.09],[-.15,0,-1]);m.f([.02,.98,1,1],-.35,1,0);q.braco(0,.15,0,.2);q.braco(1,.15,0,.2);
  const z=mix(2.0,1.72,sm(0,.8,t));K([.05,2.44,z],[0,2.37,0])}});

/* ---------- 4. isso vai sumir ---------- */
cena(44.8,48.35,S=>{semente(507);S.est('#0fb0d4',{cor2:'#0a4a8c',raio:4,foco:[0,2.2,.4],d:[22,54,50],si:2.6});const p=S.s;const ra=raios(S,'#ffffff',.09,-6,2.3);const q=firme(bocejador(gente(p,{})));const m=maoG(p,{s:.36,lado:-1});
 const tx=pin(1024,512,(x,w,h)=>{x.fillStyle='#ff1226';x.fillRect(0,0,w,h);const es=(X,Y,r,a)=>{x.beginPath();for(let i=0;i<10;i++){const k=i%2?r*.5:r,b=a+i*PI/5;x[i?'lineTo':'moveTo'](X+Math.cos(b)*k,Y+Math.sin(b)*k)}x.closePath();x.lineJoin='round';x.lineWidth=16;x.fillStyle=x.strokeStyle='#ffd23a';x.fill();x.stroke()};for(let i=0;i<4;i++)es(i*256+128,h*.5,62,.3);for(let i=0;i<4;i++)for(const y of[.2,.8]){x.fillStyle='#fff';x.beginPath();x.ellipse(i*256,h*y,26,17,0,0,7);x.fill()}});
 const bl=gr(p),bm=new T.MeshStandardMaterial({color:'#b8b8b8',map:tx,emissive:'#ffffff',emissiveMap:tx,emissiveIntensity:.15,roughness:.16});bm.userData.f=1;bm.envMapIntensity=.5;const esf=add(gr(bl),bo(.205,56,40),bm);esf.parent.rotation.z=.35;const bh=brilho(bl,0,0,-.12,1.1,'#ff7a5a',.5);add(bl,bo(.04,16,12),LUZ('#ffffff'),-.075,.09,.168,{s:[1.35,.8,.4],rz:.6});add(bl,bo(.015,10,8),LUZ('#ffffff'),-.118,.028,.167);
 const eg=estrG(1,.2),E=[];for(let i=0;i<20;i++)E.push([add(p,eg,emis(['#ffd23a','#ffffff','#ff8a9a','#ffe58a'][i%4],.5),0,0,0),i*2.4,rr(.26,.52),R()*6,rr(.03,.055)]);const F=[];for(let i=0;i<9;i++)F.push([fumo(p,0,0,0,.2,'#ffffff',.7),i*.698]);const an=add(p,ro(1,.05,PI*2,56),LUZ('#ffffff',{transparent:true,opacity:0,depthWrite:false}));const K=kam(S,{mao:.8});
 return t=>{const X=2.15,s=t-X,foi=t>=X,e0=mola(t,-.12,.42),jg=(a,d,h)=>{const u=(t-a)/d;return u>0&&u<1?4*u*(1-u)*h:0},alt=jg(.3,.4,.17),pe=mola(t,.72,.5),ante=sm(1.86,2.13,t)*(foi?0:1),tc=t>.7&&t<.72?0:0;
  /* bola: entra por baixo, um pulo na mão, avança para a lente, incha e some */
  const B0=V(mix(-.36,-.235,pe),2.2+.012*Math.sin(t*5)-.9*(1-e0),mix(.62,.98,pe)-.05*Math.sin(cl((t-.56)/.18)*PI)),hy=-.05*Math.sin(cl((t-.2)/.14)*PI)-.05*Math.exp(-(((t-.73)/.05)**2))+(foi?.12*(1-Math.exp(-s*9)*Math.cos(s*22))-1.3*sm(.3,.62,s):-.02*ante);
  m.position.set(B0.x-.40-(foi?.09*(1-Math.exp(-s*12)):0),B0.y-.375+hy,B0.z+.05);orienta(m,[1,mix(.2,.34,foi?1:0),.18],[-.18,.9,mix(.42,.6,sm(0,.3,s))]);const cu=foi?mix(.04,.2,sm(.15,.6,s))+.12*Math.sin(s*9)*Math.exp(-s*2):.34;m.f([cu,cu*.96,cu,cu*1.05],foi?.75:.55,foi?.05:.25,foi?.35:.12);
  bl.visible=!foi;bl.position.set(B0.x+ante*Math.sin(t*70)*.01,B0.y+alt+(alt>0?0:hy),B0.z);const ps=1+.03*Math.sin(t*6)+.1*ante+.05*pe,es=alt>.02?.06:0;bl.scale.set(ps*(1-es),ps*(1+es),ps);bh.scale.setScalar(1.05+.12*Math.sin(t*6)+.5*ante);bm.emissiveIntensity=.12+.28*ante;esf.rotation.y=t*2.6+5*sm(.25,.75,t)+9*Math.max(0,t-1.7)**2;
  E.forEach(([o,a,r,f,e])=>{const u=cl(s/.62);o.visible=u>0&&u<1;const w=1-Math.exp(-u*4.2);o.position.set(B0.x+Math.cos(a)*r*w*(Math.cos(a)>0?.5:.8),2.2+Math.sin(a)*r*w*.7-.2*u*u,B0.z+.03);o.scale.setScalar(e*(1-u*u)+1e-4);o.rotation.set(Math.sin(f+t*4)*.5,Math.sin(t*5+f)*.7,f+t*3)});F.forEach(([o,a])=>{const u=cl(s/.5);o.visible=u>0&&u<1;const w=1-Math.exp(-u*4);o.position.set(B0.x+Math.cos(a)*w*.26,2.2+Math.sin(a)*w*.26,B0.z-.05);o.scale.setScalar(.24+.3*w);o.material.opacity=.7*(1-u)});
  {const u=cl(s/.4);an.visible=u>0&&u<1;an.position.set(B0.x,2.2,B0.z);an.scale.setScalar(.18+.17*u);an.material.opacity=.8*(1-u)}
  /* olhar: bola, lente, bola, lente; depois susto: mão vazia, um lado, o outro, lente */
  const ob=Math.max(1-sm(.42,.55,t),sm(.7,.8,t)*(1-sm(1.0,1.1,t)),sm(1.5,1.6,t)*(1-sm(1.82,1.92,t))),jan=(a,b)=>sm(a,a+.07,s)*(1-sm(b,b+.07,s)),mv=jan(.16,.36),l1=jan(.40,.62),l2=jan(.66,.88),la=sm(.92,1.0,s),c=sm(.34,.62,s);q.vive(t+1.2);
  diz(q,t,[[0,'reta'],[.14,'o'],[.24,'aberta'],[.36,'o'],[.46,'sorri'],[.76,'o'],[.94,'aberta'],[1.12,'o'],[1.26,'sorri'],[1.55,'o'],[1.75,'aberta'],[1.9,'o'],[2.04,'aberta'],[X,'o']]);
  q.olha(foi?-.8*mv-1*l1+1*l2:-.95*ob,foi?-.7*mv+.05*(l1+l2):-.4*ob);q.cenho(foi?-.6:-.45);q.segura(0,t);q.malandro(.85*sm(1.84,1.98,t)*(foi?0:1));q.susto(foi?1-.12*Math.sin(s*9)*sm(.3,.5,s):.12+.3*sm(.68,.76,t)*(1-sm(1.0,1.2,t)));q.ri(0);q.boc(0,t);
  q.hd.rotation.x+=foi?-.16*Math.exp(-s*6)+.1*mv+.02*Math.sin(s*11):.05*ob+.03*Math.sin(t*7);q.hd.rotation.y=foi?-.16*mv-.55*l1+.55*l2+.015*Math.sin(s*40)*la:-.16*ob+.04*Math.sin(t*2);q.hd.rotation.z=(foi?.07*l1-.07*l2-.1*la:-.09+.05*Math.sin(t*2.6));
  const pu=foi?.11*Math.exp(-s*6)*Math.cos(s*18):.02*Math.abs(Math.sin(t*6));q.g.position.set(mix(mix(.5,.27,e0),0,c),-.075+pu-.1*(1-e0),foi?-.12*Math.exp(-s*5)+.22*la:-.06*pe);q.braco(0,.15,0,.2);q.braco(1,.15,0,.2);
  const z=mix(2.5,2.36,sm(0,2.1,t));K([.02+treme(t,X,.035)+treme(t,.76,.012),2.36+treme(t,X,.045,44),z],[0,2.24+treme(t,X,.045,44),0])}});
hud(45.0,46.27,'DESAFIO 2:',{y:-90,s:190,cor:'#ffffff'});hud(46.3,48.2,'ISSO VAI SUMIR',{y:-90,s:190,cor:AM});
/* ---------- 5. ah, tá! (o último quadro emenda com o quadro 0) ---------- */
const _ling=new T.Matrix4().makeTranslation(0,.09,-.3);
cena(48.35,50.35,S=>{semente(101);S.est('#ff7a3c');const p=S.s;raios(S);const D=2.0,AN=S.anim.splice(0);S.anim.push(t=>AN.forEach(f=>f(t-D)));const q=firme(bocejador(gente(p,{})));q.rosto.children.forEach(c=>{if(c.material?.color?.getHexString()=='ee7078')c.onBeforeRender=()=>c.matrixWorld.multiply(_ling)});const K=kam(S,{mao:0});
 return t=>{const v=t-D,f=sm(1.8,1.96,t),n=1-f,e=mola(t,-.12,.42),per=sm(.1,.22,t)*(1-sm(1.0,1.16,t)),ah=sm(1.12,1.22,t)*(1-sm(1.56,1.64,t)),ta=sm(1.6,1.68,t)*n,ro1=cl((t-1.14)/.42)*PI;q.vive(v+.4);q.pal(0);
  diz(q,t,[[0,'sorri'],[.2,'aberta'],[.32,'reta'],[.43,'o'],[.55,'aberta'],[.68,'o'],[.8,'sorri'],[1.22,'aberta'],[1.5,'reta'],[1.64,'aberta'],[1.86,'sorri']]);
  /* desconfia colado na lente; no 'ah' vira os olhos; no 'tá!' ri e balança a cabeça */
  q.olha((.1*Math.sin(t*5)*per-Math.cos(ro1)*.9*ah)*n,(Math.sin(ro1)*1.0*ah)*n);q.cenho(.35*per);q.segura(0,v);q.malandro(.8*e*(1-.55*sm(.4,.46,t)*(1-sm(.78,.86,t)))*(1-sm(1.1,1.2,t)));q.susto(f);q.ri(.75*ta);q.boc(.15*sm(1.84,1.97,t),v);
  q.hd.rotation.x+=(.05*Math.sin(t*13)*per-.1*ah+.12*Math.sin(cl((t-1.6)/.3)*PI))*n;q.hd.rotation.z=(.16*e*(1-sm(1.05,1.2,t))-.1*ah+.03*Math.sin(t*4))*n;q.hd.rotation.y=(-.1*per+.16*Math.sin(cl((t-1.12)/.6)*PI*3))*n;q.g.position.x=-.5*(1-e);
  const g=sm(1.05,1.9,t),y=.09*(1-sm(1.72,1.96,t));K([mix(.3,.05,g),mix(2.40,2.4277,g)+y,mix(mix(1.95,1.72,sm(0,.8,t)),1.9114,g)],[0,2.38+y,0],38-3.5*(1-sm(0,.28,t))**2)}});
hud(49.5,50.25,'AH, TÁ!',{y:-90,s:190,cor:AM});
}
