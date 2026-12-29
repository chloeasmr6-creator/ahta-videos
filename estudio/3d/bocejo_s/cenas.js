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
  U.bA.value.set(cx,cy,w,ex);U.bB.value.set(up,dn,can,sk);U.rub.value=cl(seg*.75+luta*.2+a*.1+ri*.08);U.cr.value=cl(seg*.6+ri*.5+a*.4);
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
 const vv=q.vive;q.vive=t=>{P.t=t;vv(t);sujo=true};q.pal=v=>{P.pal=cl(v);sujo=true};q.olha=(x,y)=>{P.x=cl(x,-1,1);P.y=cl(y,-1,1);sujo=true};q.cenho=v=>{P.cen=v;sujo=true};q.boca=n=>{P.boca=n;sujo=true};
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
 S.cam([[0,[.2,2.3,1.72],[-.06,2.1,-.7]],[.42,[.06,2.3,1.5],[-.05,2.14,-.7]],[.6,[.03,2.36,2.2],[0,2.13,-.2]],[1,[0,2.36,2.0],[0,2.17,-.2]]]);
 return t=>{const ab=mola(t,.22,.42),ant=vai(t,.85,1.2,.16),li=mola(t,1.13,.42),d1=sm(.75,.95,t);
  q.vive(t+2.14);q.boca('sorri');q.olha(mix(-.35,0,sm(.5,.8,t))*(1-li),-.05+.1*li);q.cenho(-.1);q.segura(0,t);q.malandro(ab*mix(1,.85,li));q.susto(0);q.ri(0);q.boc(0,t);
  q.tor.rotation.x=mix(-.3,.16,li)-.14*ant+.012*Math.sin(t*3);g0.position.z=-.32+.5*li;g0.position.y=-.12+.05*li-.02*ant;
  q.hd.rotation.x+=.2-.1*li+.1*ant-.14*quica(t,.22,18,6);q.hd.rotation.z=.07*Math.sin(t*2.2)*(1-li)-.13*ab*(1-li)+.1*li;q.hd.rotation.y=.1*(1-d1)*Math.sin(t*2);
  oc.rotation.x=mix(0,-.86,ab);ou.position.z=.4+.03*ab;ou.position.y=-.26+.05*Math.sin(t*30)*0;
  q.braco(1,mix(2.35,.35,li),mix(-.15,.95,li),mix(2.1,1.5,li),mix(0,-.1,li));h1.f({ind:mix(.25,0,li),ded:mix(.25,.95,li),pol:mix(0,.7,li)});q.bra[1].m.rotation.set(0,0,0);
  q.braco(0,-.06+.03*Math.sin(t*2.5),.75-.35*li,1.25,.25);q.g.updateWorldMatrix(true,true);const v=V(-.02,-.34,.12).applyMatrix4(q.bra[0].m.matrixWorld);co.position.copy(v);co.rotation.set(.1,0,.06*Math.sin(t*4)+.2*quica(t,1.13,14,5));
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
 S.cam([[0,[.25,3.15,6.1],[0,2.26,0]],[1,[-.1,3.05,5.5],[0,2.24,0]]]);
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
 return t=>{const T0=.13,d=sm(0,T0,t),q=t<T0?0:Math.exp(-(t-T0)*5)*Math.cos((t-T0)*17),ap=t<T0?0:.62+.4*q,k=t-T0;
  m.g.position.set(.02,mix(5.2,2.86,d*d)-.36*ap+.06,1.05);m.g.rotation.set(mix(-.5,.42,d),0,PI+.05);m.g.scale.set(1.02*(1+.16*ap),1.02*(1-.12*ap),1.02);m.f({ind:0,ded:0,pol:0,abre:.4+.9*ap});
  b.aperta(ap);p.updateMatrixWorld();b.olha(V(0,3,3),t<T0?1:1.6,0);b.ol.forEach(o=>{o.e.position.x=o.s*(.33+.42*ap);o.e.position.y=.66+.1*ap;o.e.scale.set(1,1+.35*Math.max(0,ap),1)});b.acende(1,t);
  le.forEach((l,i)=>{const v=mola(k,.0+i*.035,.32);l.position.set(l.x*v,-.6*(1-v)+.03*Math.sin(t*14+i),0);l.scale.setScalar(v+.001);l.rotation.z=(1-v)*(i-1.5)*.7+.03*Math.sin(t*9+i)});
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
cena(23.1,24.3,S=>{semente(206);S.est('#ffb21e',{cor2:'#e0561a',po:0,hi:1});const p=S.s;raios(S,'#fffbe0',.2,-7,2.3);const g0=gr(p,0,-.12,0),q=bocejador(gente(g0));
 const lz=luzes(p,0,2.9,.62,.24);for(const s of[-1,1])add(lz.g,cy(.05,.05,6,10),M(ESC,.4,.4),s*1.1,3.5,-.1);const mt=[];lz.g.traverse(o=>{if(o.material?.userData.f)mt.push(o.material)});const fl=brilho(p,0,2.9,.9,.01,'#ffe27a',1),esc=new T.PointLight('#ffd23a',0,8,1.5);esc.position.set(0,3.1,1.4);p.add(esc);
 S.cam([[0,[.06,2.5,2.6],[0,2.5,0]],[.3,[.04,2.5,2.5],[0,2.5,0]],[1,[-.04,2.5,2.3],[0,2.49,0]]]);
 return t=>{const c=mola(t,.0,.34),b=t<.3?0:1,ri=sm(.32,.46,t),ha=Math.abs(Math.sin((t-.3)*13))*ri,im=quica(t,.3,20,7);
  q.vive(t+1.2);q.boca('sorri');q.olha(0,.5*(1-sm(.2,.32,t)));q.cenho(0);q.segura(0,t);q.malandro(1-ri);q.susto(0);q.ri(ri);q.boc(0,t);
  q.hd.rotation.x+=.05-.06*ha+.1*im;q.hd.rotation.z=.09*Math.sin((t-.3)*6.5)*ri;q.hd.position.y=.45+.045*ha-.06*im;q.hd.scale.x=1+.05*im;q.tor.rotation.x=.04*ha;
  q.braco(0,.2+.1*ha,.1,.4);q.braco(1,.2+.1*ha,.1,.4);q.tor.position.y=.035*ha;
  lz.g.position.y=2.89+(1-c)*1.3-.09*im;lz.g.rotation.z=.05*Math.sin(t*7)*Math.exp(-t*1.5)+.05*im;lz.f(b?2:1,t);mt.forEach(m=>m.emissiveIntensity*=.42);fl.scale.setScalar(b?3.2*Math.exp(-(t-.3)*6)+.01:.01);esc.intensity=b?5+16*Math.exp(-(t-.3)*6):0;S.exp=.8+.17*sm(.29,.33,t);treme(S,t,.3,.07)}});
hud(23.15,24.3,'ERA A',{y:-90,s:190,cor:'#ffffff'});hud(23.42,24.3,'FASE 2!',{y:75,s:190,cor:AM});
}
/* ================= PARTE 3: 24.3 a 34.6  a tensão sobe até explodir ================= */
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
 g.f=(t,a,x,y,z,e,h=1.5)=>{const u=cl((t-a+.13)/.13),q=t<a?-.18:.42*Math.exp(-(t-a)*7)*Math.cos((t-a)*30);g.position.set(x,y+h*(1-u*u),z);g.scale.set(e*(1+q*.8),e*(1-q),e);g.rotation.z=.16*Math.exp(-Math.max(0,t-a)*4)*Math.sin((t-a)*17)};return g};
/* anel de impacto e estrelinhas do baque */
const impacto=(p,cor='#ffffff')=>{const m=new T.MeshBasicMaterial({color:cor,transparent:true,depthWrite:false}),L=[];for(let i=0;i<12;i++)L.push(add(p,cap(.018,.13,4,8),m));return(t,a,x,y,z,s=1)=>{const u=cl((t-a)/.32);L.forEach((o,i)=>{const an=mix(-.25,PI+.25,i/11),r=s*(.36+.75*(1-(1-u)**2.5));o.visible=u>0&&u<1;o.position.set(x+Math.cos(an)*r,y+Math.sin(an)*r*.8,z);o.rotation.z=an-PI/2;o.scale.setScalar(s*(1-u)+.001)});m.opacity=1-u*.4}};
/* giroflex: cúpula vermelha com refletor girando */
const sirene=(p,x,y,z,s=1)=>{const g=gr(p,x,y,z);g.scale.setScalar(s);add(g,cy(.62,.7,.24,40),M('#20283a',.35,.4),0,0,0);add(g,ro(.6,.06),M('#dfe5ee',.25,.7),0,.12,0,{rx:PI/2});const d=add(g,tor([[.55,.12],[.55,.55],[.5,.8],[.36,.98],[.16,1.06],[0,1.08]],40),M('#ff2a22',.08,.05,{transparent:true,opacity:.58,emissive:'#ff1a10',emissiveIntensity:.55}));d.material.userData.f=1;const r=gr(g,0,.55,0);add(r,cy(.05,.05,.7,12),M('#dfe5ee',.3,.7),0,-.1,0);add(r,bo(.2,18,14),LUZ('#fff2c0'),0,0,.06);add(r,new T.SphereGeometry(.34,24,14,0,PI*2,0,PI*.5),M('#f4f7ff',.12,.8,{side:2}),0,0,-.03,{rx:-PI/2});
 const fx=[1,-1].map(k=>{const G=new T.PlaneGeometry(7,2.6,1,1),a=G.attributes.position;for(let i=0;i<a.count;i++){const X=a.getX(i)+3.5;a.setXYZ(i,X*k,a.getY(i)*(X<1?.16:1),0)}const w=pin(128,8,(c,W,H)=>{const q=c.createLinearGradient(k>0?0:W,0,k>0?W:0,0);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(0,0,W,H)});return add(g,G,new T.MeshBasicMaterial({map:w,color:'#ff6a4a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:2}),0,.55,-.2)});
 const b=brilho(g,0,.55,.6,2,'#ff5a3a',.9);return{g,f(t,v=1){const a=t*9;r.rotation.y=a;const c=Math.cos(a),l=Math.sin(a);fx.forEach((o,i)=>{const k=Math.max(0,(i?-1:1)*l);o.scale.set(.2+k,1,1);o.material.opacity=.75*k*v});b.scale.setScalar(v*(1.3+2.4*Math.max(0,c)**3)+.001)}}};
/* fachos girando no fundo, atrás do rosto */
const fachos=(S,cor,op,z=-5,y=2.4,n=2)=>{const g=gr(S.s,0,y,z);for(let i=0;i<n;i++){const a=i/n*PI*2,m=new T.MeshBasicMaterial({color:cor,transparent:true,opacity:op,depthWrite:false,side:2,blending:T.AdditiveBlending});add(g,new T.CircleGeometry(16,24,a-.38,.76),m);add(g,new T.CircleGeometry(16,24,a-.2,.4),m,0,0,.01)}return g};

/* 1. a luz 3 acende com sirene */
cena(24.3,25.2,S=>{semente(301);S.est('#c4142c',{si:1.7,hi:.55,chao:0});const p=S.s,fx=fachos(S,'#ff5a30',.28,-4,2.2),L=luzes(p,0,2.05,0,1),si=sirene(p,0,2.72,-.05,.78),im=impacto(p,'#ffd9a0'),lu=new T.PointLight('#ff3a20',0,9,1.4);lu.position.set(1.1,2,1.4);p.add(lu);
 for(const s of[-1,1])add(p,cap(.06,5,8,14),M('#1b2233',.4,.4),s*1.35,5.2,-.2);
 const LM=[];L.g.traverse(o=>{if(o.material?.emissive&&o.material.userData.f)LM.push(o.material)});const LB=L.g.children.filter(o=>o.isSprite&&o.material.map===BR);
 return t=>{const on=t>=.15,k=pulo(t,.15,7),z=sm(.12,.8,t);L.f(on?3:2,t);LM.forEach((m,i)=>{if(i<2){m.emissiveIntensity=on?.12:.4;if(on)m.color.set(FC[i]).multiplyScalar(.45)}else if(on){m.color.set('#7a0202');m.emissive.set('#ff0602');m.emissiveIntensity=.62+.2*Math.sin(t*18)+.4*k}});LB.forEach((b,i)=>b.scale.setScalar(i<2?(on?.001:1.2):on?2.6+.8*Math.sin(t*18)+1.5*k:.001));if(on)L.g.scale.set(1+.09*k,1-.07*k,1);L.g.rotation.z=.05*baque(t,.15,30,5)+.02*Math.sin(t*9);L.g.position.y=2.05-.12*k;si.g.position.y=2.66-.12*k+.06*Math.abs(Math.sin(t*22))*(on?1:0);si.f(t+.1,on?1:0);fx.rotation.z=t*5;fx.visible=on;lu.intensity=on?14+9*Math.sin(t*18):0;im(t,.15,1.08,2.05,.6,1.1);
  const x=mix(.05,.5,z)+.1*baque(t,.15,60),y=2.12+.1*baque(t,.15,52);camF(S,[x,y-.1,mix(4.9,3.5,z)-.35*k],[mix(0,.62,z)+.08*baque(t,.15,60),y+.12,0]);S.co.rola=()=>.05*Math.sin(t*4)*z}});
hud(24.62,26.55,'FASE 3:',{y:-90,s:190,cor:'#ffffff'});
hud(25.85,26.55,'SEGURA!',{y:75,s:190,cor:AM});

/* 2. ele puxa o ar e trava */
cena(25.2,26.55,S=>{semente(302);S.est('#d61f3a',{si:2.1,hi:.7,chao:0});const p=S.s,q=bocejador(gente(p,{})),ju=juba(q),qt=quente(q),fx=fachos(S,'#ff8a3a',.24),lu=new T.PointLight('#ff2a18',0,7,1.2),su=suor(p,8);p.add(lu);
 return t=>{const s=mola(t,.66,.32),ant=sm(0,.5,t)*(1-sm(.6,.7,t)),b=baque(t,.7,50,8),sus=sm(0,.12,t)*(1-sm(.35,.62,t)),tr=sm(.72,1.35,t);fx.rotation.z=t*4.4+1;const a=t*8;lu.position.set(Math.sin(a)*1.6,2.7,1.5+Math.cos(a)*.35);lu.intensity=5.5;
  q.vive(t+.4);q.boca('o');q.cenho(-.35*s);q.olha(mix(.75,0,sm(.2,.42,t)),mix(.8,0,sm(.2,.42,t)));q.segura(cl(s),t);q.malandro(0);q.susto(sus);q.ri(0);q.boc(0,t);const e=Math.max(0,s-1);q.hd.rotation.x+=-.2*ant+.1*b;q.hd.rotation.z=.05*Math.sin(t*3)+.02*Math.sin(t*44)*tr;q.hd.position.set(.012*Math.sin(t*53)*tr,.45+.07*ant-.07*pulo(t,.7,8),0);q.hd.scale.set(1+.1*pulo(t,.7,7)*cl(s)+.05*tr,q.hd.scale.y*(1+.05*ant-.1*pulo(t,.7,7)+.0*e),1);q.braco(0,.2+.3*ant,0,.3);q.braco(1,.2+.3*ant,0,.3);q.tor.position.y=.05*ant;ju(0,t,.6*pulo(t,.7,6));qt(.35*tr);su(t,tr);
  const d=mix(2.2,2.12,sm(0,.7,t))-.12*pulo(t,.7,5)-.1*tr;camF(S,[.12*Math.sin(t*2)+.05*b,2.38+.04*b,d],[.02,mix(2.52,2.4,sm(.6,.75,t))+.04*b,0]);S.co.rola=()=>.03*Math.sin(t*5)}});

/* 3. só a boca, quase estourando */
cena(26.55,27.7,S=>{semente(303);S.est('#ff5a36',{si:2.5,chao:0});const p=S.s,q=bocejador(gente(p,{})),ju=juba(q),qt=quente(q),pf=pfff(p,5);
 return t=>{const g=t/1.15,p1=Math.abs(Math.sin(t*5.4)),inf=.55+.45*sm(0,.9,t),x=Math.sin(t*61)*(.004+.012*g);q.vive(.3);q.boca('reta');q.cenho(-.3);q.olha(Math.sin(t*6),-.8);q.segura(1,t);q.malandro(0);q.susto(0);q.ri(0);q.boc(0,t);q.hd.rotation.x+=-.05;q.hd.rotation.y=.05*Math.sin(t*5.4);q.hd.rotation.z=.05*Math.sin(t*5.4+.7);q.hd.position.set(x,.45+Math.sin(t*47)*.006*(1+g),0);q.hd.scale.set(1.02+.13*inf*(.7+.3*p1),q.hd.scale.y*(1-.03*p1),1+.05*inf*p1);ju();qt(.25+.4*g);
  pf(t,sm(.2,.3,t)*(.6+.6*g),x+.024*Math.sin(t*5.4),2.2,.5,.092,.75);
  camF(S,[.03*Math.sin(t*3),2.11,mix(1.13,.9,sm(0,1.15,t))-.03*p1],[.0,2.15,.3]);S.co.rola=()=>.06*Math.sin(t*4.2)}});

/* 4, 5 e 6. contagem: o número cai na cabeça e pesa; cada um mais perto, mais quente e mais tremido */
const conta=(a,b,n,o)=>cena(a,b,S=>{semente(303+(4-n));S.est(o.fundo,{si:2.5,chao:0});if(o.rs)raios(S,o.rs,.13);const p=S.s,q=o.quem?tipo(p,o.quem,{fase:.9}):bocejador(gente(p,{})),ju=juba(q),qt=quente(q),N=numero(p,n,o.cor),im=impacto(p),su=suor(p,o.suor),pf=pfff(p,4),v=o.vapor?vapor(p,36):0,D=b-a;
 return t=>{const u=t/D,A=.1,k=pulo(t,A,7),bq1=baque(t,A,55,9),f=o.f*(.6+.4*u),tr=Math.sin(t*67)*.6+Math.sin(t*41)*.4,ven=o.vence?sm(.7,1,t):0,lut=ven*(.8+.4*Math.sin(t*27+1.2));
  q.vive(t%1+.35);q.boca('reta');q.cenho(-.3);q.olha(o.ol(t),mix(.9,o.oy||0,sm(.22,.34,t)));q.segura(1-.2*ven,t);q.malandro(0);q.susto(0);q.ri(0);q.boc(.36*lut,t);
  q.hd.rotation.x+=.16*k*sm(A,A+.03,t)+.03*Math.sin(t*9);q.hd.rotation.z=o.inc*Math.sin(t*5+1)+.02*tr*f;q.hd.rotation.y=o.ry||0;q.hd.position.set(.016*tr*f,.45-(t<A?0:.1*k)+.01*Math.sin(t*59)*f,0);q.hd.scale.set((1+.05*f)*(1+(t<A?0:.12*k))+.03*f*Math.abs(Math.sin(t*8)),q.hd.scale.y*(1-(t<A?0:.15*k)),1);q.tor.position.y=t<A?0:-.05*k;ju(0,t,t<A?0:.55+.45*k);qt(o.q*(.6+.4*u)+.0);
  N.f(t,A,.016*tr*f,(o.ny||2.84)+(t<A?0:-.1*k),.42,o.e,1);N.rotation.z+=.035*Math.sin(t*31)*f+.08*ven*Math.sin(t*45);N.rotation.y=.18*Math.sin(t*4);im(t,A,0,2.92,.62,.75);su(t,.6+.3*f,0,2.47,.35,.075,...o.sr);
  pf(t,o.pf*sm(.25,.4,t)*(1-ven),.016*tr*f,2.2,.62,.1,.8);
  if(v)v(i=>{const s=i%2?1:-1;return jato(i,t,.38,28,[s*.57,2.47,-.06],[s*.62,.42,-.1],.15*sm(.12,.3,t)*(1+.4*ven),.12)});
  camF(S,[o.cx+.05*bq1+.006*tr*f,2.36+.05*bq1,mix(o.d0,o.d1,sm(0,D,t))-.1*k],[.04*bq1,o.ay+.04*bq1,0]);S.co.rola=()=>o.rola*(.6+.4*u)+.012*tr*f}});
conta(27.7,28.65,3,{fundo:'#ffb21e',rs:'#ffffff',cor:'#e8142c',e:.255,pf:.0,f:.55,q:.35,suor:8,sr:[.58,.6,.2,.95],d0:2.25,d1:2,cx:.05,ay:2.55,inc:.05,rola:.03,ol:t=>Math.sin(t*7)*.7});
conta(28.65,29.5,2,{quem:5,fundo:'#6a35d8',rs:'#c9a8ff',cor:'#ffb000',e:.215,pf:.7,f:.85,q:.35,suor:6,sr:[.52,.56,.55,1.0,.2],d0:2.0,d1:1.78,cx:-.12,ay:2.4,inc:.06,rola:-.06,ry:.06,ol:t=>-Math.sin(t*9)*.8});
conta(29.5,30.5,1,{fundo:'#ff1f1f',rs:'#ffd23c',cor:'#ffffff',e:.17,pf:1,f:1.5,q:.75,suor:4,sr:[.4,.5,.86,1.08,.16],vapor:1,vence:1,d0:1.8,d1:1.52,cx:.04,ay:2.33,inc:.07,rola:.05,ol:t=>Math.sin(t*26)*.12});

/* 7. EXPLODE */
cena(30.5,32,S=>{semente(307);S.est('#0fb3b0',{si:2.6,chao:0});const ra=raios(S,'#eafffb',.2,-6,2.3),p=S.s,q=bocejador(gente(p,{})),ju=juba(q),qt=quente(q),N=numero(p,1,'#ffffff'),v=vapor(p,40),CO=['#ffc42e','#ff4a6a','#ffffff','#ff8a2a','#b9fff2'];
 const cf=new T.InstancedMesh(bx(.09,.06,.012,.005),M('#fff',.5,0,{side:2}),60);cf.frustumCulled=false;const cc=new T.Color;for(let i=0;i<60;i++)cf.setColorAt(i,cc.set(CO[i%5]));p.add(cf);const an=[0,1,2,3].map(()=>add(p,ro(1,.045,PI*2,56),new T.MeshBasicMaterial({color:'#d6fff6',transparent:true,depthWrite:false,toneMapped:false})));
 return t=>{const A=.08,ex=sm(A-.05,A+.09,t),fe=sm(.72,.98,t),b=ex*(1-fe),ri=mola(t,.92,.3)*sm(.9,1,t),w=ex*(1-sm(.6,.95,t)),bq=baque(t,A,48,5.5),re=1-(1-sm(A,.5,t))**2,ha=Math.sin(t*24)*ri;
  q.vive(.4);q.boca('triste');q.cenho(mix(-.75,.35,cl(ri)));q.olha(0,.15);q.segura((1-ex)*.8,t);q.malandro(0);q.susto(0);q.ri(cl(ri));q.boc(Math.max(.36*(1-ex),b),t);
  q.hd.rotation.x+=-.1*b+.12*ri+.02*ha;q.hd.rotation.z=.03*Math.sin(t*33)*b+ri*(.12+.05*Math.sin(t*7));q.hd.position.set(0,.45+.05*b-.04*ri+.018*ha,-.05*b);q.hd.scale.set(1+.03*b,q.hd.scale.y*(1+.07*b*(1+bq)),1);q.tor.position.y=.012*ha-.05*ri;ju(w,t,.55*(1-ex));qt(.75*(1-sm(0,.5,t)));q.braco(0,.2+.5*b,.0,.3);q.braco(1,mix(.2+.5*b,.55,cl(ri)),mix(0,.3,cl(ri)),.3);
  /* o 1 é cuspido para o alto */const h=Math.max(0,t-A);N.position.set(.9*h*1.5,2.9+h*9,.42);N.scale.setScalar(.24);N.rotation.set(0,h*8,-h*9);N.visible=h<.5;
  an.forEach((o,i)=>{const u=cl((t-A-i*.1)/.55);o.visible=u>0&&u<1;o.position.set(0,2.2-.02*u,.55+u*1.5);o.scale.setScalar(.1+u*1.25);o.material.opacity=.75*(1-u)});
  v(i=>{const u=cl((t-A-hs(i,1)*.22)/(.5+.25*hs(i,2))),a=i*2.4,r=.45+(1-(1-u)**2)*(.75+.35*hs(i,3));return[Math.cos(a)*r,2.4+Math.sin(a)*r*1.05,-.75-.3*hs(i,4),u>0?.27*sm(0,.25,u)*(1-sm(.4,1,u))*(.6+.7*hs(i,5)):0]});
  for(let i=0;i<60;i++){const a=hs(i,11)*6.283,s=.9+1.5*hs(i,12),x=Math.cos(a)*s*(1-Math.exp(-h*3.2)),y=2.25+Math.sin(a)*s*(1-Math.exp(-h*3.2))*1.2-.7*h*h,z=-.7-hs(i,13)*.9;eu.set(t*9+i,t*7+i*2,i);const e=h>0?1.5:1e-5;cf.setMatrixAt(i,m4.compose(V(x*1.25,y,z),new T.Quaternion().setFromEuler(eu),V(e,e,e)))}cf.instanceMatrix.needsUpdate=true;
  const d=mix(mix(1.5,2.15,re),1.95,sm(.75,1.45,t));camF(S,[.06*Math.sin(t*3)+.09*bq,2.32+.07*bq,d],[.05*bq,mix(mix(2.33,2.3,re),2.42,sm(.75,1.1,t))+.05*bq,0]);S.co.rola=()=>.06*bq+.02*Math.sin(t*4)}});
hud(30.58,31.93,'PIOROU,',{y:-90,s:190,cor:'#ffffff'});
hud(31.42,31.93,'NÉ?',{y:75,s:190,cor:AM});

/* 8. a panela de pressão */
const panela=(p)=>{const g=gr(p),co=M('#ffc02a',.24,.12),c0=co.color.clone(),es=M('#232a3c',.45,.15),ac=M('#e6ebf4',.2,.65);add(g,tor([[0,-3],[1.35,-3],[1.62,-2.86],[1.75,-2.5],[1.77,-1.4],[1.75,-.34],[1.7,-.22],[0,-.22]],72),co);add(g,ro(1.73,.085,PI*2,72),ac,0,-.22,0,{rx:PI/2});for(const s of[-1,1]){add(g,bx(.55,.3,.62,.13),es,s*1.92,-.62,0);add(g,bx(.2,.5,.5,.08),ac,s*1.73,-.62,0)}
 add(g,bo(.3,20,14),LUZ('#ffffff',{transparent:true,opacity:.5}),-1.18,-.75,1.27,{s:[.28,.85,.1],ry:-.75});
 const lid=gr(g);add(lid,tor([[0,-.3],[1.7,-.3],[1.8,-.28],[1.8,-.2],[1.66,-.13],[1.3,-.05],[.7,.0],[0,.02]],72),ac);add(g,new T.CircleGeometry(1.64,48),LUZ('#ffb347'),0,-.205,0,{rx:-PI/2});add(lid,ro(1.74,.06,PI*2,72),es,0,-.27,0,{rx:PI/2});
 /* rosto da panela */
 const f=gr(g,0,-.79,1.62),ol=[-1,1].map(s=>{const e=gr(f,s*.62,.02,-.06);e.rotation.y=s*.22;add(e,bo(.3,36,26),M('#fffdf8',.16),0,0,0,{s:[1,1.12,.5]});const i=gr(e,0,0,.09);add(i,bo(.17,26,20),M('#3a7fd0',.15),0,0,0,{s:[1,1.08,.5]});add(i,bo(.115,22,16),M('#0d0a14',.08),0,0,.04,{s:[1,1.08,.5]});add(i,bo(.045,12,10),LUZ('#fff'),.055,.07,.095,{s:[1,1.1,.5]});add(i,bo(.02,10,8),LUZ('#fff'),-.05,-.06,.095);const pa=add(e,new T.SphereGeometry(.325,34,18,0,PI*2,0,PI*.5),co,0,0,0,{s:[1.01,1.12,.56]}),pb=add(e,new T.SphereGeometry(.32,34,18,0,PI*2,PI*.5,PI*.5),co,0,0,0,{s:[1.01,1.12,.54]}),so=add(f,cap(.05,.28,8,16),es,s*.62,.44,.1,{rz:PI/2});return{e,i,pa,pb,so,s}});ol.forEach(o=>o.pa.visible=o.pb.visible=false);
 const bc=[-1,1].map(s=>add(f,bo(.24,28,20),M('#ff7f86',.5),s*1.08,-.34,-.34,{s:[1,.85,.55]}));const bg=grade(40,10,1),bm=add(f,bg,M('#4a0c1c',.6));bm.frustumCulled=false;const bb=add(f,bo(1,36,26),M('#4a0c1c',.7),0,-.2,.12);const li=add(f,bo(1,26,18),M('#ff7d92',.4),0,-.5,.17);
 return{g,lid,co,rosto(t,v,ab){co.color.copy(c0).lerp(new T.Color('#f0180c'),v);co.emissive.set('#ff2a08');co.emissiveIntensity=.28*v;ol.forEach(o=>{o.i.position.set(.05*Math.sin(t*13)*v,.1+.03*Math.sin(t*5),.09-.01);o.pa.rotation.x=mix(-.95,-1.35,v);o.pb.rotation.x=mix(.75,.95,v)-.0;o.e.scale.setScalar(1+.14*v+.02*Math.sin(t*40)*v);o.so.rotation.z=PI/2-o.s*(.32+.2*v);o.so.position.y=.43+.08*v+.02*Math.sin(t*38)*v});bc.forEach((o,i)=>o.scale.set(1.05+.55*v+.06*Math.sin(t*30),.9+.45*v,.6+.25*v));
  for(let i=0;i<=40;i++){const u=i/20-1,x=u*.27,y=-.1-.05*u*u+.035*Math.sin(u*9+t*34)*(.5+v)*(1-u*u),r=.04*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(u),6)));for(let j=0;j<=10;j++){const a=j/10*PI*2;bg.p(i,j,x,y+Math.cos(a)*r,.17-.05*u*u+Math.sin(a)*r)}}bg.ok();bm.visible=ab<.05;bb.visible=ab>=.05;li.visible=ab>.3;bb.scale.set(.2+.05*ab,.02+.23*ab,.08);bb.position.y=-.38;li.position.y=-.47;li.scale.set(.15,.09*ab,.06)}}};
const mostrador=(p,x,y,z,s)=>{const g=gr(p,x,y,z);g.scale.setScalar(s);add(g,cy(1,1,.3,56),M('#232a3c',.35,.3),0,0,0,{rx:PI/2});add(g,ro(.96,.1,PI*2,64),M('#ffc93c',.25,.55),0,0,.15);const f=add(g,new T.CircleGeometry(.92,56),M('#fffaf0',.5,0,{emissive:'#fffaf0',emissiveIntensity:.25}),0,0,.16);f.material.userData.f=1;const A0=PI*1.17,A1=-PI*.17,CO=['#35c463','#a6d53a','#ffc42e','#ff8a2a','#ff2f2a'];CO.forEach((c,i)=>add(g,new T.RingGeometry(.55,.86,24,1,mix(A0,A1,(i+1)/5)+.03,(A0-A1)/5-.06),LUZ(c,{toneMapped:false}),0,0,.17));const n=gr(g,0,0,.22);add(n,ext([[0,-.13],[.8,0],[0,.13]],.04,.012),M(INK,.4));add(n,bo(.14,20,14),M('#ff2f2a',.3),0,0,.02,{s:[1,1,.5]});const pl=placa(g,'VONTADE',0,-.52,.3,.34,{fixa:1,cor:INK,borda:'#fffaf0'}),b=brilho(g,0,0,.4,.01,'#ff5a3a',.7);return{g,f(v,t){n.rotation.z=mix(A0,A1,v);b.scale.setScalar(.001+3.2*sm(.75,1,v)*(.8+.2*Math.sin(t*22)))}}};
cena(32,34.6,S=>{semente(308);S.est('#2b74e8',{si:2.7,raio:8,cor2:'#0f2f86',chao:0});raios(S,'#bfe0ff',.1,-7,1);const p=S.s,P=panela(p),q=bocejador(gente(P.lid,{s:1.24,x:.36,z:.3})),ju=juba(q),qt=quente(q),G=mostrador(P.lid,-1.12,1.4,-.1,.72),v=vapor(p,64),su=suor(P.lid,8),fg=new T.PointLight('#ff8a2a',4,9,1.3);fg.position.set(0,-2.6,3);p.add(fg);
 add(P.lid,cy(.09,.09,1.1,18),M('#ffc93c',.25,.55),-1.12,.42,-.12);add(P.lid,cy(.17,.2,.14,20),M('#ffc93c',.25,.55),-1.12,.0,-.12);
 const HO=[[.42,.07],[.78,.1],[1.12,.13],[1.42,.3],[1.72,.2],[1.98,.24],[2.24,.34]];
 return t=>{/* pulos da tampa: parábolas cada vez mais altas */let h=0,k=0,tl=0;HO.forEach(([a,A],i)=>{const d=.2+.12*A,u=(t-a)/d;if(u>0&&u<1){h=Math.max(h,4*A*u*(1-u));tl=(i%2?1:-1)*Math.sin(u*PI)*A*.35}if(u>=1)k+=Math.exp(-(u-1)*d*11)*A*2.2*Math.cos((u-1)*d*42)});
  const pr=sm(.2,1.35,t)*.45+.55*mola(t,1.38,.35),pv=cl(pr),bo2=sm(2.02,2.5,t),x=Math.sin(t*57)*(.008+.022*pv);P.g.position.set(x,0,0);P.g.rotation.z=.012*Math.sin(t*31)*pv;P.g.scale.set(1+.03*pv*Math.sin(t*17)+.03*k,1-.03*pv*Math.sin(t*17)-.03*k,1+.02*k);P.lid.position.y=h;P.lid.rotation.z=tl;P.rosto(t,pv,0);
  G.f(.06+.94*Math.min(1.03,pr+.025*Math.sin(t*37)*(.4+pv)),t);G.g.rotation.z=.05*Math.sin(t*23)*pv-tl;G.g.scale.setScalar(.72*(1+.16*pulo(t,1.42,4)*(t>1.42?1:0)));
  const no2=h*1.2;q.g.position.y=-.93*1.24+h*.08;q.vive(t);q.boca('reta');q.cenho(-.3);q.olha(mix(Math.sin(t*5)*.5,-.9,vai(t,1.4,2,.12)),mix(-.7,.2,sm(.5,.8,t)));q.segura(1-bo2,t);q.malandro(0);q.susto(0);q.ri(0);q.boc(.92*bo2,t);
  q.quad.rotation.x=.98-.2*no2;q.cab.rotation.x=-.5;q.hd.rotation.x+=-.38+.2*no2-.1*k;q.hd.rotation.z=.1*Math.sin(t*6)+tl;q.hd.position.y=.45-.06*k+.05*no2;ju(0,t,-.5*no2);qt(.3+.35*pv*(1-bo2));q.bra.forEach((b,i)=>q.braco(i,(i?.32:.55)+.9*no2,.9-.3*no2,.25,-.35));q.per.forEach((e,i)=>{e.o.rotation.set(-1.42-.98-.5*no2+.2*no2,0,e.s*(.95+.1*Math.sin(t*9+i)));e.j.rotation.x=.15+.3*Math.abs(Math.sin(t*8+i*2))-.2*no2});
  su(t,.6+.4*pv,.36,1.5,1.1,.1,.7,.7,.1,1,.3);
  v(i=>{const s=i%2?1:-1;if(i<40){const f=.6+.4*pv+1.2*h,a=s>0?.35+hs(i,6)*.5:-.35-hs(i,6)*.5;return jato(i,t,.55,40,[s*1.72*Math.cos(a*.6),-.2+h*.5,.7*hs(i,8)+.2],[s*1.05,.25+.3*hs(i,9),.2],.25*f,.3)}const J=jato(i,t,.6,24,[1.42,.05+h,-.45],[.1,1.9,-.2],.36*(.65+.35*pv),.28);return J});
  const z0=sm(.1,.62,t),z1=sm(.6,2.6,t),im=baque(t,.02,40,8);camF(S,[.3*Math.sin(t*1.4)+.06*k,mix(-.9,1.2,z0)+.05*k,mix(4.6,7.1,z0)-.5*z1],[.04*k,mix(-.95,.17,z0)+.55*h+.06*k+.05*im,.6]);S.co.rola=()=>.025*Math.sin(t*3.3)+.02*k}});
hud(32.8,34.5,'SEGURAR DÁ',{y:-90,s:190,cor:'#ffffff'});
hud(33.35,34.5,'MAIS VONTADE',{y:75,s:190,cor:AM});
}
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
