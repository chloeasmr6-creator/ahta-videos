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
 const vv=q.vive;q.vive=t=>{P.t=t;vv(t);sujo=true};q.pal=v=>{P.pal=cl(v);sujo=true};q.olha=(x,y)=>{P.x=cl(x,-1,1);P.y=cl(y,-1,1);sujo=true};q.cenho=v=>{P.cen=v;sujo=true};q.boca=n=>{P.boca=n;sujo=true};
 const vz=q.vive;q.vive=t=>{h.rotation.z=0;return vz(t)};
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
