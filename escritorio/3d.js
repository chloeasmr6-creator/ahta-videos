/* escritório 3D ao vivo, só no computador (o celular toca filmes) */
globalThis.montar3d=async function montar3d(){try{
const V=(x,y,z)=>new THREE.Vector3(x,y,z),rad=g=>g*Math.PI/180,PI=Math.PI;
const rend=new THREE.WebGLRenderer({canvas:$('c'),antialias:NIVEL<2,alpha:true,powerPreference:'default'});
let dpr=Math.min(devicePixelRatio,[2,1.5,1][NIVEL]);rend.setPixelRatio(dpr);rend.shadowMap.enabled=NIVEL<2;rend.shadowMap.type=THREE.PCFSoftShadowMap;
rend.toneMapping=THREE.ACESFilmicToneMapping;
const cena=new THREE.Scene(),cam=new THREE.PerspectiveCamera(28,1,.5,200);

/* luz refletida: uma sala simples de painéis claros, usada só para dar brilho aos materiais */
{const s=new THREE.Scene(),p=(c,i,x,y,z,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 s.background=new THREE.Color('#8d7460');p('#fff1dc',5,-6,4,0,5,7);p('#ffffff',3,0,8,1,8,3);p('#ffd9b0',1.6,6,3,4,4,4);p('#5a3a28',1,0,-6,0,14,14);
 const g=new THREE.PMREMGenerator(rend);cena.environment=g.fromScene(s,.03).texture;g.dispose()}
const hemi=new THREE.HemisphereLight('#fff','#b77b52',1),sol=new THREE.DirectionalLight('#fff',1);cena.add(hemi,sol);
sol.castShadow=NIVEL<2;sol.shadow.mapSize.setScalar([2048,1024,512][NIVEL]);Object.assign(sol.shadow.camera,{left:-21,right:21,top:20,bottom:-20,near:1,far:75});sol.shadow.bias=-.0005;sol.shadow.normalBias=.035;sol.shadow.radius=3;

const std=(r,m=0,o={})=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:r,metalness:m,...o});
const MAT={fosco:std(.85),tecido:std(1,0,{envMapIntensity:.55}),brilho:std(.28),metal:std(.32,.85),pele:std(.72,0,{envMapIntensity:.8}),luz:new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false})};
const caixa=(w,h,d,r=.05)=>{const g=new THREE.BoxGeometry(1,1,1,3,3,3),p=g.attributes.position,n=g.attributes.normal,v=V(0,0,0);r=Math.min(r,w/2,h/2,d/2);
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const s=[v.x,v.y,v.z].map(Math.sign);v.normalize();n.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,s[0]*(w/2-r)+v.x*r,s[1]*(h/2-r)+v.y*r,s[2]*(d/2-r)+v.z*r)}return g};
const reta=(w,h,d)=>new THREE.BoxGeometry(w,h,d),cil=(a,b,h,s=12)=>new THREE.CylinderGeometry(a,b,h,s),bola=(r,...a)=>new THREE.SphereGeometry(r,r>.2?18:12,r>.2?12:8,...a),bolinha=r=>new THREE.SphereGeometry(r,7,5),cap=(r,h)=>new THREE.CapsuleGeometry(r,h,3,10),torno=(pts,s=16)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),s),aro=(a,b,c=PI*2)=>new THREE.TorusGeometry(a,b,5,16,c);
const FIXOS=[],CHAO={};class Peca{constructor(){this.b={};this.k='fosco'}
 m(k){this.k=k;return this}
 add(g,cor,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1){const m=new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(sx,sy,sz));
  g=(g.index?g.toNonIndexed():g).applyMatrix4(m);(this.b[this.k]??=[]).push([g,new THREE.Color(cor)]);return this}
 malha(fixo){const G=new THREE.Group();for(const k in this.b){const p=this.b[k];let n=0,o=0;p.forEach(([g])=>n+=g.attributes.position.count);const P=new Float32Array(n*3),N=new Int8Array(n*4),C=new Uint16Array(n*4);
  p.forEach(([g,c])=>{P.set(g.attributes.position.array,o*3);const q=g.attributes.position.count,na=g.attributes.normal.array,R=Math.round(c.r*65535),Gg=Math.round(c.g*65535),B=Math.round(c.b*65535);for(let i=0,k=o*4;i<q;i++,k+=4){N[k]=Math.round(na[i*3]*127);N[k+1]=Math.round(na[i*3+1]*127);N[k+2]=Math.round(na[i*3+2]*127);C[k]=R;C[k+1]=Gg;C[k+2]=B;C[k+3]=65535}o+=q});
  const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.BufferAttribute(P,3));b.setAttribute('normal',new THREE.BufferAttribute(N,4,true));b.setAttribute('color',new THREE.BufferAttribute(C,4,true));
  const r=new THREE.Mesh(b,MAT[k]);r.castShadow=k!='luz';r.receiveShadow=k!='luz';G.add(r);if(fixo&&k!='luz')FIXOS.push(r)}return G}}
const papel=(W,H)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=[8,4,1][NIVEL];return{c,t,x:c.getContext('2d'),W,H}};
const tela=(w,h,W,H,q=1,o={})=>{q*=[1,.7,.5][NIVEL];const p=papel(Math.round(W*q),Math.round(H*q));p.x.scale(q,q);p.t.generateMipmaps=false;p.t.minFilter=THREE.LinearFilter;p.W=W;p.H=H;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:p.t,toneMapped:false,...o}));m.userData=p;return m};
const INK='#0d1424',AM='#ffc42e',VM='#e23d26',CREME='#fff3da',MAD='#b9743f',MADC='#d9a063',PETR='#1f5560',F=(x,s,w=900)=>x.font=`${w} ${s}px Archivo,sans-serif`;
let semente=7;const ac=()=>(semente=(semente*16807)%2147483647)/2147483647;

/* sombra de contato, para nada parecer flutuar */
const mancha=papel(128,128);{const g=mancha.x.createRadialGradient(64,64,6,64,64,64);g.addColorStop(0,'rgba(40,14,4,.62)');g.addColorStop(.55,'rgba(40,14,4,.28)');g.addColorStop(1,'rgba(40,14,4,0)');mancha.x.fillStyle=g;mancha.x.fillRect(0,0,128,128)}
const mSombra=new THREE.MeshBasicMaterial({map:mancha.t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2});
const sombra=(p,x,z,w,d,y=.022)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mSombra);m.rotation.x=-PI/2;m.position.set(x,y,z);p.add(m);return m};

await passo(10);
/* ---- sala ---- */
const X=9.9,Z0=-10.8,Z1=19.6,ZM=(Z0+Z1)/2,ZL=Z1-Z0,ALT=5.2,sala=new Peca();
{const p=papel(1536,2360),x=p.x,n=17,w=1536/n;for(let i=0;i<n;i++){let y=-ac()*300;while(y<2360){const h=260+ac()*220,l=50+ac()*13;x.fillStyle=`hsl(${25+ac()*5} ${46+ac()*9}% ${l-6}%)`;x.fillRect(i*w,y,w,h);
   for(let k=0;k<26;k++){x.strokeStyle=`rgba(${ac()>.5?'70,30,8':'255,225,180'},${.05+ac()*.1})`;x.lineWidth=.6+ac()*1.6;const a=i*w+ac()*w,o=(ac()-.5)*14;x.beginPath();x.moveTo(a,y);x.bezierCurveTo(a+o,y+h*.3,a-o,y+h*.7,a+o*.4,y+h);x.save();x.stroke();x.restore()}
   x.fillStyle='rgba(50,20,5,.6)';x.fillRect(i*w,y+h-2,w,2.5);y+=h}x.fillStyle='rgba(50,20,5,.6)';x.fillRect(i*w-1,0,2.2,2360)}
 /* carpete de cada sala, pintado no próprio piso */
 const U=1536/(X*2),V2=2360/ZL;EQUIPE.forEach(e=>{if(!e.cor)return;const a=(e.cx-2.08+X)*U,b=(e.cz-2.08-Z0)*V2,q=4.16*U,h=4.16*V2;x.fillStyle=e.cor;x.globalAlpha=.93;x.fillRect(a,b,q,h);x.globalAlpha=1;for(let k=0;k<900;k++){x.fillStyle=ac()>.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.07)';x.fillRect(a+ac()*q,b+ac()*h,6+ac()*12,1.6)}x.strokeStyle='rgba(255,244,214,.5)';x.lineWidth=3;x.strokeRect(a+15,b+15,q-30,h-30)});
 const f=new THREE.Mesh(new THREE.PlaneGeometry(X*2,ZL),new THREE.MeshStandardMaterial({map:p.t,roughness:.42,envMapIntensity:.8}));f.rotation.x=-PI/2;f.position.set(0,.01,ZM);f.receiveShadow=true;cena.add(f);CHAO.p=p;CHAO.m=f}
sala.add(caixa(X*2+.7,.6,ZL+.7,.1),'#3a2015',.0,-.31,ZM);
{// tijolo aparente no fundo
 const p=papel(1024,384),b=papel(1024,384),L=16,A=32;p.x.fillStyle='#b98a70';p.x.fillRect(0,0,1024,384);b.x.fillStyle='#000';b.x.fillRect(0,0,1024,384);
 for(let j=0;j<384/L;j++)for(let i=-1;i<1024/A+1;i++){const x=i*A+(j%2)*A/2;p.x.fillStyle=`hsl(${11+ac()*7} ${56+ac()*12}% ${40+ac()*13}%)`;p.x.fillRect(x+1,j*L+1,A-2.4,L-2.4);b.x.fillStyle=`hsl(0 0% ${70+ac()*30}%)`;b.x.fillRect(x+1,j*L+1,A-2.4,L-2.4)}
 b.t.colorSpace=THREE.NoColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(X*2,ALT),new THREE.MeshStandardMaterial({map:p.t,bumpMap:b.t,bumpScale:2.2,roughness:.9}));m.position.set(0,ALT/2,Z0);m.receiveShadow=true;cena.add(m);CHAO.q=p;CHAO.n=m}
sala.add(reta(X*2+.7,ALT+.1,.34),'#7c2f1f',0,ALT/2,Z0-.18).add(caixa(X*2+.76,.14,.44,.03),INK,0,ALT+.08,Z0-.16);
for(const[a,b]of[[0,.95],[4.15,ALT]])sala.add(reta(.34,b-a,ZL+.34),CREME,-X-.17,(a+b)/2,ZM);
sala.add(caixa(.44,.14,ZL+.44,.03),INK,-X-.17,ALT+.08,ZM);
const jan=[...LINHAS,13.15,17.35],pil=[[-10.7,.4],[-6.5,.5],[-2.2,.5],[2.1,.5],[6.4,.5],[10.85,.8],[15.25,.45],[19.45,.5]];pil.forEach(([z,w])=>sala.add(reta(.34,3.3,w),CREME,-X-.17,2.55,z));
jan.forEach(z=>{sala.m('metal');for(const y of[1,2.05,3.1,4.12])sala.add(reta(.09,.07,3.9),'#20242e',-X-.12,y,z);for(let k=-2;k<3;k++)sala.add(reta(.09,3.15,.07),'#20242e',-X-.12,2.55,z+k*.97);sala.m('fosco').add(caixa(.56,.12,4.1,.04),MADC,-X+.08,.95,z)});
sala.add(caixa(X*2,.24,.07,.02),'#2b1710',0,.12,Z0+.04).add(caixa(.07,.24,ZL,.02),'#fffaf0',-X+.04,.12,ZM);
// estantes baixas sob as janelas, com livros
const livros=['#e23d26','#ffc42e','#1f5560','#f6ead0','#3b57a6','#d9567d','#0d1424','#2f9e8f'];
[-4.35,4.25].forEach(z=>{sala.add(caixa(.55,.08,3.4,.02),MAD,-X+.36,.82,z).add(caixa(.55,.08,3.4,.02),MAD,-X+.36,.12,z);for(const k of[-1,-.33,.33,1])sala.add(caixa(.55,.7,.07,.02),MAD,-X+.36,.47,z+k*1.66);
 let a=z-1.55;while(a<z+1.5){const w=.07+ac()*.07,h=.36+ac()*.2;if(ac()>.14)sala.add(caixa(.34,h,w,.012),livros[Math.floor(ac()*8)],-X+.4,.17+h/2,a+w/2);a+=w+.012}});
const planta=(x,z,s=1,vaso='#f6ead0')=>{sombra(cena,x,z,1.7*s,1.7*s);sala.m('fosco').add(torno([[0,0],[.24,0],[.33,.5],[.35,.56],[.29,.56],[.27,.46],[0,.46]].map(p=>[p[0]*s,p[1]*s])),vaso,x,0,z).add(cil(.27*s,.27*s,.04),'#2b1710',x,.47*s,z);
 for(let i=0;i<17;i++){const a=i*2.4,t=.25+(i%5)*.2,h=(.62+(i%6)*.17)*s,R=(.12+t*.42)*s;sala.add(cil(.012*s,.018*s,h),'#3f7a3a',x+Math.sin(a)*R*.5,.45*s+h/2,z+Math.cos(a)*R*.5,Math.cos(a)*t*.5,0,-Math.sin(a)*t*.5).add(bola(.27*s),['#2c7a45','#3b9a58','#23693c','#56ad5b'][i%4],x+Math.sin(a)*R*1.25,.45*s+h+.05*s,z+Math.cos(a)*R*1.25,Math.cos(a)*(t+.3),a,-Math.sin(a)*(t+.3),.62,.12,1.15)}};
planta(-9.2,11.7,.9,VM);planta(9.2,13.1,.9,AM);planta(8.9,18.6,1.15);planta(6.7,18.8,.85,PETR);planta(9,15.6,.9,AM);planta(-4.95,-10.2,.6);planta(4.95,-10.2,.6,PETR);

// plantas pequenas no parapeito
[-9.6,-7.6,-1,1,7.6,9.5].forEach((z,i)=>{sala.add(cil(.13,.1,.2),[VM,AM,PETR,'#fff'][i%4],-X+.12,1.1,z);for(let k=0;k<7;k++)sala.add(bolinha(.11),k%2?'#3b9a58':'#2c7a45',-X+.12+Math.sin(k*2.4)*.09,1.26+(k%3)*.06,z+Math.cos(k*2.4)*.1)});
// tapetes tecidos
const tapete=(x,z,w,d,c)=>{const p=papel(512,Math.round(512*d/w)),H=p.c.height,g=p.x;g.fillStyle=c[0];g.fillRect(0,0,512,H);g.fillStyle=c[1];g.fillRect(22,22,468,H-44);g.fillStyle=c[0];g.fillRect(34,34,444,H-68);for(let j=0;j<9;j++)for(let i=0;i<9;i++){g.fillStyle=(i+j)%2?c[1]:c[2];const a=62+i*49,b=60+j*(H-120)/8.4;g.beginPath();g.moveTo(a,b-15);g.lineTo(a+15,b);g.lineTo(a,b+15);g.lineTo(a-15,b);g.fill()}
 for(let k=0;k<H;k+=3){g.fillStyle=`rgba(0,0,0,${.03+ac()*.05})`;g.fillRect(0,k,512,1)}const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({map:p.t,roughness:1,envMapIntensity:.4}));m.rotation.x=-PI/2;m.position.set(x,.03,z);m.receiveShadow=true;cena.add(m)};
tapete(-7.75,8.55,3.7,3.7,[PETR,'#f6ead0',AM]);
// copa
{const x=-7.7,z=18.85;sombra(cena,x,z,4,2);sala.m('fosco').add(caixa(3,1.02,.85,.04),PETR,x,.52,z);for(let i=0;i<4;i++)sala.add(caixa(.68,.8,.05,.02),'#2b6975',x-1.08+i*.72,.52,z-.43).m('metal').add(caixa(.22,.03,.05,.01),AM,x-1.08+i*.72,.82,z-.47).m('fosco');sala.m('brilho').add(caixa(3.15,.09,.98,.03),'#fff8ea',x,1.07,z);
 sala.m('metal').add(caixa(.8,.75,.55,.08),'#c9ced8',x-.85,1.5,z).add(caixa(.62,.1,.5,.03),'#20242e',x-.85,1.16,z-.12).add(cil(.05,.05,.16),'#20242e',x-.85,1.52,z-.33).m('brilho').add(caixa(.6,.2,.04,.02),VM,x-.85,1.75,z-.27);
 [[.0,AM],[.24,'#fff'],[.48,VM]].forEach(([k,c])=>sala.add(cil(.09,.075,.17),c,x+k,1.2,z-.1));sala.m('fosco').add(torno([[0,0],[.2,0],[.33,.16],[.3,.17],[.18,.04],[0,.04]]),MADC,x+1.05,1.12,z);[['#e23d26',0,0],['#f2a11f',.13,.05],['#7fae3c',-.1,.08],['#e23d26',.03,-.11]].forEach(([c,a,b])=>sala.m('brilho').add(bola(.095),c,x+1.05+a,1.27,z+b))}
// trilhos com luminárias pendentes
const lamp=[];const pend=new Peca(),lum=new THREE.Group();
[[-4.95,-6.4,1],[-4.95,-2],[-4.95,3,1],[-4.95,8],[4.95,-6.4,1],[4.95,-2],[4.95,3,1],[4.95,8],[0,11.4,1],[-2.6,15.8],[2.6,15.8,1]].forEach(([x,z,luz])=>{pend.m('metal').add(cil(.012,.012,1.1),'#20242e',x,ALT-.42,z).add(cil(.09,.09,.05),'#20242e',x,ALT+.13,z).m('brilho').add(torno([[.05,.3],[.09,.26],[.34,.02],[.36,0],[.33,0],[.07,.22]]),z>12?AM:x<0?AM:VM,x,ALT-1.25,z);const b=new THREE.Mesh(bola(.13),new THREE.MeshBasicMaterial({color:'#fff3cf',toneMapped:false}));b.position.set(x,ALT-1.2,z);lum.add(b);const l=luz&&lamp.filter(q=>q.l).length<[6,4,2][NIVEL]?new THREE.PointLight('#ffc27a',1,13,1.5):null;if(l){l.position.set(x,ALT-1.4,z);cena.add(l)}lamp.push({b,l,x,z})});
MAT.brilho.side=2;{const g=pend.malha();g.traverse(o=>{o.castShadow=false});lum.add(g);cena.add(lum)}
// refletor de estúdio e tripé
{const x=-6.25,z=2.9;sombra(cena,x,z,1.4,1.4);sala.m('metal');for(let k=0;k<3;k++){const a=k*2.1;sala.add(cil(.02,.02,.95),'#20242e',x+Math.sin(a)*.22,.44,z+Math.cos(a)*.22,-Math.cos(a)*.45,0,Math.sin(a)*.45)}sala.add(cil(.022,.022,1.5),'#20242e',x,1.5,z).m('fosco').add(caixa(.95,.95,.2,.06),INK,x-.09,2.35,z+.06,.25,-.98,0).m('luz').add(caixa(.84,.84,.03,.02),'#fff6e2',x-.175,2.33,z+.117,.25,-.98,0)}
// quadros com as capas já feitas
const mold=new Peca(),quadros=[];const moldura=(img,z,y)=>{const t=tela(.98*.8,.55*.8,320,180);t.position.set(-X+.05,y,z);t.rotation.y=PI/2;const d=()=>{t.userData.x.drawImage(img,0,0,320,180);t.userData.t.needsUpdate=true};img.complete&&img.naturalWidth?d():img.addEventListener('load',d);cena.add(t);mold.m('fosco').add(caixa(.05,.52,.86,.01),INK,-X+.02,y,z)};
cena.add(sala.malha(1));

/* céu e cidade */
const janelas=jan.map((z,i)=>{const t=tela(3.95,3.3,320,267,2);t.position.set(-X-.3,2.55,z);t.rotation.y=PI/2;cena.add(t);return[t,i]});
function ceu(noite){janelas.forEach(([t,i])=>{const{x,W,H}=t.userData,g=x.createLinearGradient(0,0,0,H),h=new Date().getHours();(noite?['#0a1233','#2a3170','#6b4a86']:h>=16?['#3f8fd0','#ffcf8a','#ff9d5c']:['#3da5e6','#a9ddf5','#e6f6fb']).forEach((c,k)=>g.addColorStop(k/2,c));x.fillStyle=g;x.fillRect(0,0,W,H);semente=99+i*31;
 if(noite)for(let k=0;k<40;k++){x.fillStyle=`rgba(255,255,255,${ac()})`;x.fillRect(ac()*W,ac()*H*.45,1.4,1.4)}else for(let k=0;k<3;k++){x.fillStyle='rgba(255,255,255,.55)';const a=ac()*W,b=30+ac()*70;for(let q=0;q<5;q++){x.beginPath();x.ellipse(a+q*16,b+(q%2)*5,18,9,0,0,7);x.fill()}}
 for(let c=0;c<3;c++)for(let k=-1;k<9;k++){const a=[130,95,48][c]+ac()*60,w=30+ac()*22,px=k*40+ac()*14;x.fillStyle=noite?['#262a5c','#181d47','#0c1030'][c]:['#a9bccb','#7d99ae','#54738c'][c];x.fillRect(px,H-a,w,a);if(ac()>.6)x.fillRect(px+w/2-1,H-a-16,2,16);if(c)for(let r=0;r<a/11-1;r++)for(let q=0;q<w/9-1;q++)if(ac()>(noite?.5:.25)){x.fillStyle=noite?['#ffd873','#ffb84d','#cfe3ff'][Math.floor(ac()*3)]:'rgba(230,243,250,.55)';x.fillRect(px+4+q*9,H-a+6+r*11,4.5,5)}}t.userData.t.needsUpdate=true})}

await passo(25);
/* letreiro em volume, com luz atrás */
let halo;{const s=new THREE.Shape(),w=2.5,h=1.05,r=.62;s.moveTo(-w+r,h);s.lineTo(w-r,h);s.quadraticCurveTo(w,h,w,h-r);s.lineTo(w,-h+r);s.quadraticCurveTo(w,-h,w-r,-h);s.lineTo(-.65,-h);s.lineTo(-1.75,-h-.72);s.lineTo(-1.5,-h);s.lineTo(-w+r,-h);s.quadraticCurveTo(-w,-h,-w,-h+r);s.lineTo(-w,h-r);s.quadraticCurveTo(-w,h,-w+r,h);
 const ex=(e,d,c,z,m)=>{const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,curveSegments:14});const q=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:c,roughness:.4,...m}));q.scale.set(e,e,1);q.position.set(.1,3.55,z);q.castShadow=true;cena.add(q);return q};ex(1,.16,INK,Z0+.12);ex(.9,.1,AM,Z0+.3,{emissive:AM,emissiveIntensity:.25});
 const t=tela(4.4,1.8,880,360,1,{transparent:true}),d=()=>{const x=t.userData.x;x.clearRect(0,0,880,360);x.fillStyle=INK;F(x,262);x.textAlign='center';x.fillText('Ah, tá!',440,270);t.userData.t.needsUpdate=true};d();document.fonts?.load('900 100px Archivo').then(d);t.position.set(.1,3.55,Z0+.45);cena.add(t);
 const p=papel(256,128),g=p.x.createRadialGradient(128,64,10,128,64,126);g.addColorStop(0,'rgba(255,190,60,.95)');g.addColorStop(.5,'rgba(255,150,40,.4)');g.addColorStop(1,'rgba(255,120,20,0)');p.x.scale(1,1);p.x.fillStyle=g;p.x.fillRect(0,-64,256,256);halo=new THREE.Mesh(new THREE.PlaneGeometry(9,4.8),new THREE.MeshBasicMaterial({map:p.t,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));halo.position.set(.1,3.45,Z0+.03);cena.add(halo)}
const anim=[],telas=[];
/* telão de números */
{const W=520,H=220,t=tela(2.6,1.1,W,H,1.6),x=t.userData.x;t.position.set(-6,4.25,Z0+.12);cena.add(t);cena.add(new Peca().m('brilho').add(caixa(2.72,1.22,.08,.03),'#14181f',-6,4.25,Z0+.06).malha());let ult='';
 anim.push(()=>{const k=nums?nums.ins+'/'+nums.ver:'-';if(k==ult)return;ult=k;x.fillStyle=INK;x.fillRect(0,0,W,H);x.textAlign='center';[[nums?.ins,nums?.ins==1?'inscrito':'inscritos',130,AM],[nums?.ver,'visualizações',390,'#8fd3c8']].forEach(([v,n,a,c])=>{x.fillStyle=c;F(x,96);x.fillText(v==null?'–':new Intl.NumberFormat('pt-BR',{notation:'compact'}).format(v),a,120);x.fillStyle='#fff';F(x,29,700);x.fillText(n,a,172)});t.userData.t.needsUpdate=true})}
/* relógio de parede com a hora certa */
{const r=tela(1.15,1.15,200,200,2,{transparent:true});r.position.set(5,4.2,Z0+.12);cena.add(r);const d=()=>{const{x,t}=r.userData,h=new Date;x.clearRect(0,0,200,200);x.fillStyle=INK;x.beginPath();x.arc(100,100,98,0,7);x.fill();x.fillStyle='#fffaf0';x.beginPath();x.arc(100,100,84,0,7);x.fill();x.lineCap='round';const p=(a,b,c,w,k)=>{x.strokeStyle=k;x.lineWidth=w;x.beginPath();x.moveTo(100+Math.sin(a)*b,100-Math.cos(a)*b);x.lineTo(100+Math.sin(a)*c,100-Math.cos(a)*c);x.stroke()};for(let i=0;i<12;i++)p(i*PI/6,68,76,5,INK);const m=h.getMinutes();p((h.getHours()%12+m/60)*PI/6,0,42,10,INK);p(m*PI/30,0,64,7,INK);x.fillStyle=VM;x.beginPath();x.arc(100,100,9,0,7);x.fill();t.needsUpdate=true};d();setInterval(d,2e4)}

await passo(32);
/* ---- gente ---- */
const crânio=r=>{const g=new THREE.SphereGeometry(r,20,14),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)/r;if(y<0){p.setX(i,p.getX(i)*(1+y*.2));p.setZ(i,p.getZ(i)*(1+y*.08))}}g.computeVertexNormals();return g};
class Pele extends Peca{m(){this.k='pele';return this}constructor(){super();this.k='pele'}}
function pessoa(e,sentado=true){
 const g=new THREE.Group(),c=new Pele(),h=sentado?.6:.95,calca=e.calca||'#2b3552',tn=e.tenis||'#fff8ea',R=.285;
 c.m('tecido').add(torno([[0,.0],[.2,.0],[.235,.1],[.225,.26],[.262,.48],[.245,.59],[.15,.67],[.085,.7],[0,.7]]),e.roupa,0,h,0,0,0,0,1,1,.74).add(aro(.105,.032),e.gola||'#fff8ea',0,h+.685,0,PI/2+.1);
 if(e.capuz)c.add(aro(.15,.075,PI*1.3),e.roupa,0,h+.62,-.05,PI/2-.25,0,-PI*.15+PI).add(cil(.009,.009,.2),'#fff',.06,h+.52,.19,.1).add(cil(.009,.009,.2),'#fff',-.06,h+.52,.19,.1);
 if(e.jaqueta)c.add(caixa(.15,.5,.05,.02),'#fff8ea',0,h+.36,.17,-.04);
 if(e.cracha)c.add(caixa(.1,.13,.02,.01),AM,0,h+.33,.2);
 c.m('pele').add(cil(.075,.085,.16),e.pele,0,h+.74,0);
 const perna=s=>{const p=new Pele();p.m('tecido').add(cap(.105,.62),calca,0,-.38,0).m('fosco').add(caixa(.17,.12,.32,.055),tn,0,-.86,.06).add(caixa(.175,.04,.33,.02),'#20242e',0,-.915,.06);const G=new THREE.Group();G.add(p.malha());G.position.set(s*.12,h+.02,0);g.add(G);return G};let p1,p2;
 if(sentado){for(const s of[-1,1])c.m('tecido').add(cap(.115,.38),calca,s*.14,h+.02,.24,PI/2,0,s*.06).add(cap(.092,.32),calca,s*.155,.33,.5,-.08).m('fosco').add(caixa(.17,.12,.32,.055),tn,s*.16,.085,.56).add(caixa(.175,.04,.33,.02),'#20242e',s*.16,.03,.56)}else{p1=perna(-1);p2=perna(1)}
 g.add(c.malha());
 /* cabeça */
 const q=new Pele(),k=e.cab,y=.25;q.m('pele').add(crânio(R),e.pele,0,y,0,0,0,0,1,1.1,.98).add(bola(.042),e.pele,0,y-.035,R*.97,0,0,0,1,1.05,1.15);for(const s of[-1,1])q.add(bola(.06),e.pele,s*.275,y-.02,-.01,0,0,0,.6,1.15,1).m('brilho').add(bola(.056),'#fffdf8',s*.105,y+.045,.236,0,0,0,1,1.12,.55).m('pele').add(caixa(.105,.024,.03,.012),k,s*.108,y+.142,.262,0,0,-s*.12);
 q.add(aro(.068,.013,PI),'#7b2d22',0,y-.105,.266,.2,0,PI).add(bolinha(.04),'#e88f7c',.165,y-.07,.205,0,0,0,1,.7,.35).add(bolinha(.04),'#e88f7c',-.165,y-.07,.205,0,0,0,1,.7,.35);
 q.m('tecido');const cp=(t,i=-.36)=>q.add(new THREE.SphereGeometry(R+.025,24,14,0,PI*2,0,t),k,0,y+.012,-.012,i,0,0,1.02,1.12,1.03);
 if(e.corte=='curto'){cp(1.72);for(let i=0;i<7;i++)q.add(bola(.1),k,-.18+i*.06,y+.29-Math.abs(i-3)*.02,.14,.5,0,(i-3)*.2,.75,.62,1.3)}
 if(e.corte=='longo'){cp(1.8);q.add(torno([[0,-.42],[.2,-.4],[.27,-.2],[.3,.1],[.2,.3],[0,.32]]),k,0,y-.06,-.1,0,0,0,1,1,.62);for(const s of[-1,1])q.add(cap(.055,.34),k,s*.265,y-.12,.06,0,0,s*.08).add(bola(.15),k,s*.12,y+.235,.16,.5,0,-s*.55,1.15,.42,.8)}
 if(e.corte=='coque'){cp(1.75);q.add(bola(.135),k,0,y+.39,-.1).add(aro(.075,.022),e.gola||VM,0,y+.31,-.085,PI/2-.3);for(const s of[-1,1])q.add(bola(.14),k,s*.11,y+.235,.15,.5,0,-s*.6,1.2,.4,.8)}
 if(e.corte=='black')for(let i=0;i<54;i++){const a=i*2.4,u=1-i/54*1.18,r=Math.sqrt(1-u*u);if(u<.55&&Math.cos(a)*r>.35)continue;q.add(bolinha(.115),k,Math.sin(a)*r*.33,y+.08+u*.31,Math.cos(a)*r*.32-.045)}
 if(e.corte=='bone'){cp(1.7);q.add(new THREE.SphereGeometry(R+.045,24,12,0,PI*2,0,1.36),VM,0,y+.03,-.005,-.14,0,0,1.02,1.1,1.05).add(caixa(.36,.03,.28,.015),VM,0,y+.115,.37,.12)}
 if(e.corte=='grisalho'){q.add(new THREE.SphereGeometry(R+.022,24,14,0,PI*2,.5,1.35),k,0,y,-.02,-.62,0,0,1.03,1.1,1.03);for(let i=0;i<9;i++){const a=(i-4)*.33;q.add(bolinha(.075),k,Math.sin(a)*.225,y-.17-Math.cos(a)*.035,Math.cos(a)*.2+.012)}q.add(caixa(.17,.032,.04,.015),k,0,y-.08,.287)}
 if(e.oculos)for(const s of[-1,1])q.m('metal').add(aro(.078,.011),'#20242e',s*.105,y+.045,.285).add(cil(.007,.007,.28),'#20242e',s*.24,y+.05,.15,PI/2);if(e.oculos)q.add(cil(.008,.008,.06),'#20242e',0,y+.055,.29,0,0,PI/2);
 if(e.fone){q.m('brilho').add(aro(.345,.028,PI),INK,0,y+.03,0);for(const s of[-1,1])q.add(cil(.1,.1,.09),VM,s*.325,y-.01,0,0,0,PI/2)}
 const cab=new THREE.Group();cab.add(q.malha());const o=new Pele().m('brilho');for(const s of[-1,1])o.add(bola(.031),'#2a1710',s*.105,0,0).add(bolinha(.009),'#fff',s*.105+.012,.013,.026);const ol=o.malha();ol.position.set(0,y+.043,.247);cab.add(ol);cab.position.y=h+.79;g.add(cab);
 const br=s=>{const b=new THREE.Group();b.add(new Pele().m('tecido').add(cap(.078,.22),e.roupa,0,-.15,0).malha());const a=new THREE.Group();a.position.y=-.31;const m=new Pele();if(e.manga)m.m('tecido').add(cap(.066,.2),e.roupa,0,-.12,0);else m.m('pele').add(cap(.056,.22),e.pele,0,-.13,0);m.m('pele').add(bola(.07),e.pele,0,-.32,.01,0,0,0,.8,1.15,.62).add(cap(.02,.05),e.pele,-s*.055,-.3,.03,-.4,0,-s*.5);if(e.relogio&&s>0)m.m('brilho').add(cil(.066,.066,.04),INK,0,-.23,0);a.add(m.malha());b.add(a);b.position.set(s*.285,h+.585,0);b.rotation.z=s*.13;g.add(b);return{b,a}};
 return Object.assign(g,{cab,ol,e1:br(-1),d1:br(1),p1,p2,f:ac()*9})}
const pose=(b,x,y,z)=>{b.b.rotation.x=x;b.a.rotation.x=y;if(z!=null)b.b.rotation.z=z};
const vai=(a,b,t)=>a+(b-a)*t,suave=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
function pisca(p,t){p.ol.scale.y=((t+p.f)%3.7)<.12?.1:1;p.ol.position.x=Math.sin(Math.floor((t+p.f)/1.9)*3.1)*.016}
/* digita, mexe no mouse e de vez em quando para e pensa */
function digita(p,t){pisca(p,t);const c=(t+p.f*3)%17,m=suave((c-7)*2)*(1-suave((c-10.5)*2)),s=suave((c-13)*2)*(1-suave((c-16)*2)),d=1-Math.max(m,s);
 pose(p.e1,-.62+Math.sin(t*13+p.f)*.045*d,-.98+Math.sin(t*12+p.f)*.09*d);pose(p.d1,vai(vai(-.62+Math.cos(t*11)*.045*d,-.78,m),-1.05,s),vai(vai(-.98+Math.cos(t*13+p.f)*.09*d,-.55+Math.sin(t*3)*.06,m),-2.05,s),vai(.13,vai(.4,-.12,s),Math.max(m,s)));
 p.cab.rotation.set(vai(.1+Math.sin(t*1.3+p.f)*.035,-.1,s),Math.sin(t*.7+p.f)*.13+s*.28,s*.1);p.scale.y=1+Math.sin(t*1.7+p.f)*.004}

await passo(36);
/* ---- telas ---- */
const bg=(x,W,H,c)=>{x.fillStyle=c;x.fillRect(0,0,W,H)},ig={};[['thumb',T1],['animacao',T2]].forEach(([k,s])=>{ig[k]=new Image;ig[k].src=s});
const barra=(x,W,c,t)=>{x.fillStyle=c;x.fillRect(0,0,W,24);['#ff6b5a',AM,'#5fc27e'].forEach((k,i)=>{x.fillStyle=k;x.beginPath();x.arc(14+i*13,12,4,0,7);x.fill()});x.fillStyle='#fff';F(x,12,700);x.textAlign='left';x.fillText(t,60,16.5)};
const DES={
 pesquisa(x,W,H,t){bg(x,W,H,'#fff');const o=(t*12)%132;x.save();x.beginPath();x.rect(0,24,W,H);x.clip();for(let j=0;j<3;j++){const y=36+j*132-o;x.fillStyle=INK;x.fillRect(20,y,150,13);for(let i=0;i<5;i++){x.fillStyle=i==2?'#ffe08a':'#d3d8e1';x.fillRect(20,y+24+i*16,168-(i*37)%60,8)}x.fillStyle=[PETR,VM,AM][j];x.fillRect(208,y,92,92)}x.restore();barra(x,W,PETR,'Fontes')},
 roteiro(x,W,H,t){bg(x,W,H,'#fffdf5');const n=Math.floor(t*9)%150;for(let i=0;i<8;i++){const l=[13,17,16,18,9,17,15,18][i],w=Math.min(l,Math.max(0,n-i*17))*14;x.fillStyle=i==0?VM:'#3a4256';x.fillRect(24,38+i*19,w,9);if(n>=i*17&&n<i*17+17){x.fillStyle=VM;x.fillRect(27+w,35+i*19,2.5,15)}}barra(x,W,INK,'Roteiro')},
 animacao(x,W,H,t){bg(x,W,H,'#1a2136');ig.animacao.complete&&x.drawImage(ig.animacao,48,28,224,126);x.fillStyle='#2b3552';for(let i=0;i<5;i++)x.fillRect(8,32+i*24,32,18);for(let j=0;j<2;j++)for(let i=0;i<7;i++){x.fillStyle=[AM,VM,'#4fb3a5','#7d6bd0'][(i+j*2)%4];x.fillRect(8+i*44+j*12,162+j*17,38,13)}x.fillStyle='#fff';x.fillRect((t*26)%W,157,2.5,43);barra(x,W,INK,'Animação')},
 legendas(x,W,H,t){bg(x,W,H,'#1a2136');ig.animacao.complete&&x.drawImage(ig.animacao,0,24,W,176);x.fillStyle='rgba(13,20,36,.62)';x.fillRect(0,24,W,176);F(x,40);x.textAlign='center';const p=['VOCÊ','APERTA','O BOTÃO','E A LUZ','ACENDE!'],k=Math.floor(t*1.4)%5;x.fillStyle=k==4?AM:'#fff';x.fillText(p[k],W/2,128);barra(x,W,'#7a3b8f','Legendas')},
 trilha(x,W,H,t){bg(x,W,H,INK);for(let i=0;i<20;i++){const h=12+Math.abs(Math.sin(t*3+i*1.7)*Math.cos(t*1.3+i))*140;for(let q=0;q<h/9;q++){x.fillStyle=q>12?VM:q>8?AM:'#4fb3a5';x.fillRect(12+i*15,H-14-q*9,11,7)}}barra(x,W,'#24365e','Trilha')},
 thumb(x,W,H,t){bg(x,W,H,'#e8ebf0');ig.thumb.complete&&x.drawImage(ig.thumb,44,32,270,152);['#e23d26','#ffc42e','#2f9e8f','#3b57a6','#d9567d'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.arc(21,48+i*28,9,0,7);x.fill()});x.strokeStyle=INK;x.lineWidth=2.5;x.setLineDash([7,5]);const a=(Math.sin(t)+1)*24;x.strokeRect(62+a,50+a/2,120,82);x.setLineDash([]);barra(x,W,'#d9567d','Capa')},
 shorts(x,W,H,t){bg(x,W,H,'#e8ebf0');x.fillStyle=INK;x.beginPath();x.roundRect(110,30,100,166,12);x.fill();x.save();x.beginPath();x.roundRect(115,35,90,156,8);x.clip();ig.thumb.complete&&x.drawImage(ig.thumb,-20,35,278,156);x.fillStyle=AM;x.fillRect(115,186,90*((t/6)%1),5);x.restore();for(let i=0;i<4;i++){x.fillStyle=i==Math.floor(t/3)%4?VM:'#c3c9d4';x.fillRect(20,40+i*38,70,30);x.fillRect(230,40+i*38,70,30)}barra(x,W,'#2f9e8f','Shorts')},
 publicacao(x,W,H,t){bg(x,W,H,'#fff');const h0=new Date;h0.setDate(h0.getDate()-h0.getDay());F(x,11,700);x.textAlign='center';for(let i=0;i<28;i++){const c=i%7,l=Math.floor(i/7),D=new Date(h0);D.setDate(D.getDate()+i);const z=D.toLocaleDateString('en-CA'),at=(posts||[]).filter(p=>p.publicationDate.dateTime.startsWith(z)),hj=z==new Date().toLocaleDateString('en-CA');x.fillStyle=at.some(p=>!p.draft)?AM:at.length?'#ffe9b0':'#f1f3f6';x.fillRect(12+c*43,34+l*41,38,36);x.fillStyle=INK;x.fillText(D.getDate(),31+c*43,48+l*41);at.slice(0,2).forEach((p,q)=>{x.fillStyle=curto(p)?PETR:VM;x.fillRect(17+c*43,53+l*41+q*8,28,5)});if(hj){x.strokeStyle=INK;x.lineWidth=2+Math.sin(t*3);x.strokeRect(12+c*43,34+l*41,38,36)}}barra(x,W,VM,'Agenda')},
 analise(x,W,H,t){bg(x,W,H,'#fff');x.strokeStyle='#dfe3ea';x.lineWidth=1.5;for(let i=1;i<6;i++){x.beginPath();x.moveTo(20,24+i*28);x.lineTo(W-20,24+i*28);x.stroke()}x.fillStyle=VM;x.beginPath();x.arc(30,164,6+Math.sin(t*3)*2,0,7);x.fill();x.fillStyle=INK;F(x,20);x.textAlign='center';if(nums){F(x,44);x.fillText(nums.ins,W/2,104);F(x,17);x.fillText(nums.ins==1?'inscrito':'inscritos',W/2,130)}else{x.fillText('Juntando os',W/2,98);x.fillText('primeiros números',W/2,122)};barra(x,W,'#3b57a6','Números')},
 checagem(x,W,H,t){bg(x,W,H,'#fff');const n=Math.floor(t*.7)%7;for(let i=0;i<6;i++){const y=38+i*26,ok=i<n;x.fillStyle=ok?'#2f9e8f':'#e4e7ed';x.beginPath();x.roundRect(20,y,18,18,5);x.fill();if(ok){x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(24,y+9);x.lineTo(28,y+13);x.lineTo(34,y+5);x.stroke()}x.fillStyle=i==n?AM:'#cfd5df';x.fillRect(50,y+5,150+(i*37)%90,8)}barra(x,W,PETR,'Checagem')},
 personagens(x,W,H,t){bg(x,W,H,'#ffe9b0');const p=['#8d5a3b','#f0c19c','#5f3822'];for(let i=0;i<3;i++){const X=60+i*100,Y=112+Math.sin(t*2+i)*3;x.fillStyle=[VM,PETR,'#7a3b8f'][i];x.beginPath();x.roundRect(X-34,Y+34,68,70,20);x.fill();x.fillStyle=p[i];x.beginPath();x.arc(X,Y,34,0,7);x.fill();x.fillStyle='#20140e';x.beginPath();x.arc(X,Y-9,35,Math.PI,0);x.fill();const q=(t+i)%3<.15?1:5;for(const s of[-12,12]){x.beginPath();x.ellipse(X+s,Y+2,4,q,0,0,7);x.fill()}x.lineWidth=3;x.strokeStyle='#20140e';x.beginPath();x.arc(X,Y+10,9,.2,2.9);x.stroke()}barra(x,W,'#d9567d','Personagens')},
 mixagem(x,W,H,t){bg(x,W,H,'#141b30');[['Voz',AM],['Música','#4fb3a5'],['Efeitos',VM]].forEach(([n,c],k)=>{const y=62+k*52;x.fillStyle='#fff';F(x,13,700);x.textAlign='left';x.fillText(n,12,y+5);x.fillStyle=c;for(let i=0;i<58;i++){const a=t*2.2+i*.35,h=k==0?Math.abs(Math.sin(a)*Math.sin(a*.37))*30:k==1?6+Math.abs(Math.sin(a*.5))*(9+6*Math.sin(t)):(i+Math.floor(t*6))%19<3?22:1;x.fillRect(74+i*4.1,y-h/2,2.6,h)}});x.fillStyle='#fff';x.fillRect(74+(t*30)%236,28,2,164);barra(x,W,'#4c6b3c','Mixagem')},
 qualidade(x,W,H,t){bg(x,W,H,'#1a2136');const f=[ig.thumb,ig.animacao];for(let i=0;i<6;i++){const X=12+(i%3)*101,Y=32+Math.floor(i/3)*82,m=f[(i+Math.floor(t/6))%2];m.complete&&m.naturalWidth&&x.drawImage(m,X,Y,94,53);const ok=i<Math.floor(t*.9)%8;x.fillStyle=ok?'#2f9e8f':'#3a4668';x.beginPath();x.roundRect(X,Y+58,94,12,6);x.fill()}barra(x,W,VM,'Qualidade')},
 comunidade(x,W,H,t){bg(x,W,H,'#f3f5f8');const o=(t*10)%56;x.save();x.beginPath();x.rect(0,24,W,H);x.clip();for(let i=0;i<5;i++){const y=36+i*56-o,d=(i+Math.floor(t*10/56))%2;x.fillStyle=d?'#2f9e8f':'#fff';x.beginPath();x.roundRect(d?96:46,y,206,42,14);x.fill();x.fillStyle=d?'rgba(255,255,255,.75)':'#cfd5df';x.fillRect((d?96:46)+14,y+11,150,7);x.fillRect((d?96:46)+14,y+25,96,7);x.fillStyle=[VM,AM,PETR][i%3];if(!d){x.beginPath();x.arc(26,y+20,13,0,7);x.fill()}}x.restore();barra(x,W,'#2f9e8f','Comunidade')},
 direcao(x,W,H,t){bg(x,W,H,'#eef1f5');['Fazer','Fazendo','Pronto'].forEach((n,k)=>{x.fillStyle='#fff';x.beginPath();x.roundRect(8+k*104,30,96,164,8);x.fill();x.fillStyle=INK;F(x,12);x.textAlign='left';x.fillText(n,16+k*104,46);for(let i=0;i<[3,1,4][k];i++){x.fillStyle=[AM,VM,PETR][(i+k)%3];x.beginPath();x.roundRect(16+k*104,54+i*34+(k==1?Math.sin(t*2)*2:0),80,27,6);x.fill()}});barra(x,W,INK,'Direção')},
 cenarios(x,W,H,t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#4db4ee');g.addColorStop(1,'#ffe3a8');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#fff2b8';x.beginPath();x.arc(246,66,22,0,7);x.fill();[['#7fb58a',150,.012,9],['#4f9468',170,.018,8]].forEach(([c,y,f,a],k)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,H);for(let i=0;i<=W;i+=8)x.lineTo(i,y+Math.sin(i*f+k*2)*a*1.6);x.lineTo(W,H);x.fill()});x.fillStyle='#e8ecf2';for(let i=0;i<3;i++){const c=(i*130+t*7)%(W+80)-40;x.beginPath();x.ellipse(c,56+i*17,28,10,0,0,7);x.fill()}x.fillStyle=VM;x.fillRect(120,118,54,48);x.fillStyle='#8d2f1c';x.beginPath();x.moveTo(112,120);x.lineTo(147,92);x.lineTo(182,120);x.fill();barra(x,W,'#d98a2b','Cenários')},
 descricao(x,W,H,t){bg(x,W,H,'#fff');x.fillStyle=INK;x.fillRect(20,40,190,13);const n=Math.floor(t*8)%110;for(let i=0;i<5;i++){x.fillStyle='#cfd5df';x.fillRect(20,66+i*17,Math.min(20,Math.max(0,n-i*20))*13,8)}['#AhTá','#Curiosidades'].forEach((h,i)=>{x.fillStyle=[VM,PETR][i];x.beginPath();x.roundRect(20+i*78,162,i?122:68,24,12);x.fill();x.fillStyle='#fff';F(x,12,700);x.textAlign='center';x.fillText(h,(20+i*78)+(i?61:34),178)});barra(x,W,'#c9452f','Descrição')},
 dono(x,W,H,t){bg(x,W,H,INK);ig.thumb.complete&&x.drawImage(ig.thumb,70,32,180,101);x.fillStyle=Math.sin(t*2)>-.3?AM:'#d9a11a';x.beginPath();x.roundRect(W/2-52,146,104,42,21);x.fill();x.fillStyle=INK;F(x,26);x.textAlign='center';x.fillText('Ok',W/2,176);const n=espera().length;if(n){x.fillStyle=VM;x.beginPath();x.arc(258,40,21,0,7);x.fill();x.fillStyle='#fff';F(x,24);x.fillText(n,258,48.5)}},
 revisao(x,W,H,t){const k=Math.floor(t/6)%2,m=k?ig.thumb:ig.animacao,z=1+((t/6)%1)*.08;m.complete&&x.drawImage(m,-W*(z-1)/2,-H*(z-1)/2,W*z,H*z);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,H-12,W,12);x.fillStyle=VM;x.fillRect(0,H-12,W*((t/6)%1),12)}
};
const liga=(m,f)=>telas.push({m,f});
const brilhoTela=(g,x,y,z,w,d,c='#9fd0ff')=>{};

/* ---- mesas ---- */
for(const[i,e]of EQUIPE.entries()){if(i%2==0)await passo(38+Math.round(i*1.7));
 const g=new THREE.Group(),m=new Peca(),gente=e.tipo!='dono';g.position.set(e.x,e.tipo=='dono'?.25:0,e.z);g.rotation.y=rad(e.r);g.scale.setScalar(e.tipo=='dono'?1.42:1.12);e.g=g;
 const cadeira=c=>{sombra(g,0,0,1.5,1.5);m.m('tecido').add(caixa(.66,.12,.62,.055),c,0,.47,.02).add(caixa(.6,.72,.1,.05),c,0,1.02,-.36,-.1).m('metal').add(cil(.035,.035,.3),'#8b93a3',0,.28,0).add(caixa(.07,.36,.05,.02),'#20242e',0,.62,-.36,-.15);for(const s of[-1,1])m.m('fosco').add(caixa(.07,.045,.36,.02),'#20242e',s*.36,.74,0).add(caixa(.045,.26,.05,.02),'#20242e',s*.36,.6,-.05);
  for(let k=0;k<5;k++){const a=k*PI*.4;m.m('metal').add(caixa(.05,.045,.34,.02),'#20242e',Math.sin(a)*.17,.12,Math.cos(a)*.17,0,a).m('fosco').add(bolinha(.045),'#20242e',Math.sin(a)*.33,.05,Math.cos(a)*.33)}};
 const mesa=(w,c)=>{sombra(g,0,1.02,w*1.3,1.9);m.m('brilho').add(caixa(w,.075,1.1,.03),c,0,.865,1.02).m('metal');for(const s of[-1,1])m.add(caixa(.06,.82,.06,.02),'#20242e',s*(w/2-.12),.42,.62).add(caixa(.06,.82,.06,.02),'#20242e',s*(w/2-.12),.42,1.42).add(caixa(.06,.05,.86,.02),'#20242e',s*(w/2-.12),.04,1.02);m.add(caixa(w-.3,.05,.05,.02),'#20242e',0,.7,1.42).add(cil(.17,.13,.36),i%2?'#8b93a3':VM,-w/2-.28,.18,1.25).m('fosco').add(caixa(.42,.52,.6,.03),e.gav||CREME,w/2-.42,.5,1.05);for(let k=0;k<3;k++)m.add(caixa(.36,.13,.03,.01),'#fffaf0',w/2-.42,.32+k*.17,.74)};
 const monitor=(x,w,h,ry,f)=>{const q=new THREE.Group();q.position.set(x,.9,1.3);q.rotation.y=ry;q.add(new Peca().m('brilho').add(caixa(w+.05,h+.05,.05,.02),'#14181f',0,.28+h/2,0).add(caixa(w*.5,h*.5,.1,.04),'#20242e',0,.28+h/2,.05).m('metal').add(cil(.03,.03,.32),'#aab1bf',0,.16,.05).add(caixa(.4,.022,.24,.01),'#aab1bf',0,.012,.04).malha(1));const t=tela(w,h,320,200,1.6);t.position.set(0,.28+h/2,-.03);t.rotation.y=PI;q.add(t);g.add(q);liga(t,f)};
 const abajur=(x,z,c)=>{m.m('metal').add(cil(.1,.11,.03),c,x,.92,z).add(cil(.014,.014,.42),c,x,1.12,z,0,0,.25).add(cil(.014,.014,.36),c,x+.06,1.42,z,0,0,-1).m('brilho').add(torno([[.03,.14],[.05,.13],[.13,0],[.115,0],[.03,.1]]),c,x+.24,1.42,z,0,0,-.35).m('luz').add(bolinha(.045),'#fff0c4',x+.25,1.44,z)};
 const caneca=(x,z,c)=>m.m('brilho').add(cil(.07,.06,.14),c,x,.975,z).add(aro(.042,.013),c,x+.075,.975,z).add(cil(.058,.058,.01),'#3b1f12',x,1.04,z);
 if(e.tipo=='mesa'||e.tipo=='dono'){cadeira(e.cad||'#e9e2d2');mesa(e.duplo?2.7:2.15,e.tipo=='dono'?'#7a4323':MADC);m.m('fosco').add(caixa(.68,.028,.23,.012),'#fffaf0',0,.92,.72);for(let a=0;a<4;a++)for(let b=0;b<12;b++)m.add(reta(.042,.016,.038),(a+b)%7?'#cfd5df':AM,-.29+b*.053,.938,.65+a*.047);m.m('brilho').add(bola(.055),'#fffaf0',.5,.92,.72,0,0,0,.8,.55,1.2);
  if(e.duplo){monitor(-.62,1.1,.69,.22,DES.animacao);monitor(.62,1.1,.69,-.22,DES.roteiro)}else monitor(0,1.3,.81,0,DES[e.tipo=='dono'?'dono':e.id]);
  caneca(e.duplo?1.1:.86,.8,[VM,AM,PETR][i%3]);
  if(e.som){for(const s of[-1,1])m.m('fosco').add(caixa(.28,.5,.3,.03),'#20242e',s*.87,1.15,1.28,0,-s*.25).m('brilho').add(cil(.09,.09,.02),AM,s*.85,1.07,1.12,PI/2,0,s*.25).add(cil(.045,.045,.02),AM,s*.85,1.27,1.12,PI/2,0,s*.25);m.m('fosco').add(caixa(1,.05,.24,.02),'#20242e',0,.93,.98);for(let k=0;k<14;k++)m.add(caixa(.06,.03,.2,.008),k%7==1||k%7==4?INK:'#fffaf0',-.44+k*.068,.965,.98)}
  else if(!e.duplo)abajur(-.92,1.3,i%2?VM:PETR);
  if(e.id=='thumb'){m.m('fosco').add(cil(.09,.08,.18),'#fffaf0',-.75,1,.85);[VM,AM,'#2f9e8f',INK].forEach((c,k)=>m.add(cil(.014,.014,.3),c,-.78+k*.02,1.13,.85,(k-1.5)*.12,0,(k-1.5)*.12))}
  if(e.tipo=='dono')m.m('metal').add(cil(.2,.23,.07),'#20242e',-.6,.94,.75).m('brilho').add(cil(.15,.15,.1),VM,-.6,1.01,.75).add(bola(.15,0,7,0,PI/2),VM,-.6,1.06,.75,0,0,0,1,.3,1)}
 if(e.tipo=='laptop'){cadeira(e.cad||'#e9e2d2');mesa(2.05,MADC);const q=new THREE.Group();q.position.set(0,.915,.92);q.add(new Peca().m('metal').add(caixa(.8,.028,.52,.012),'#c3c9d4',0,0,-.02).add(caixa(.8,.52,.024,.012),'#c3c9d4',0,.26,.35,.28).m('fosco').add(caixa(.7,.01,.26,.004),'#20242e',0,.016,.05).m('luz').add(cil(.045,.045,.01),AM,0,.27,.372,PI/2+.28).malha());const t=tela(.74,.4625,320,200,1.6);t.position.set(0,.265,.334);t.rotation.order='YXZ';t.rotation.set(-.28,PI,0);q.add(t);g.add(q);liga(t,DES[e.id]);caneca(.72,.72,[VM,AM,PETR][i%3]);
  if(e.livros)[[VM,0],['#3b57a6',.1],[AM,.2],[PETR,.3],['#d9567d',.4]].forEach(([c,y],k)=>m.m('fosco').add(caixa(.46,.08,.33,.01),c,-.7,.955+y*.85,1.1,0,k*.22).add(reta(.43,.06,.31),'#fffaf0',-.69,.955+y*.85,1.105,0,k*.22));
  if(e.celular)m.m('metal').add(cil(.02,.12,.14),'#20242e',-.7,.97,1.1).m('brilho').add(caixa(.25,.5,.03,.02),'#14181f',-.7,1.28,1.08,-.12,.25).m('luz').add(caixa(.22,.45,.034,.01),VM,-.7,1.28,1.079,-.12,.25);
  if(e.id=='roteiro'){for(let k=0;k<5;k++)m.m('fosco').add(reta(.33,.008,.45),'#fffdf5',-.68,.91+k*.009,.98,0,k*.13);m.add(cil(.012,.012,.3),VM,-.6,.965,.95,PI/2,0,.6)}
  if(e.id=='analise'){m.m('fosco').add(cil(.11,.085,.17),VM,-.72,.99,1.15);for(let k=0;k<11;k++)m.add(bolinha(.1),k%2?'#3b9a58':'#2c7a45',-.72+Math.sin(k*2.4)*.1,1.12+(k%4)*.06,1.15+Math.cos(k*2.4)*.1)}}
 if(e.tipo=='quadro'){sombra(g,1.1,.9,1.1,1.1);const q=tela(3.6,1.9,740,390,1.4),{x,W,H,t}=q.userData;const d=()=>{bg(x,W,H,'#fffefa');[['Pix','#d3d8e1'],['Energia','#d3d8e1'],['Sono','#d3d8e1'],['Avião','#d3d8e1'],['Semana',AM],['Micro-ondas','#ff9f7f'],['GPS','#8fd3c8'],['Bocejo',AM]].forEach(([s,c],k)=>{const a=24+(k%4)*178,b=20+Math.floor(k/4)*184;x.save();x.translate(a+78,b+80);x.rotate((k%3-1)*.05);x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=9;x.shadowOffsetY=5;x.fillStyle=c;x.fillRect(-76,-76,152,152);x.shadowColor='transparent';x.fillStyle=INK;F(x,k==5?23:33);x.textAlign='center';x.fillText(s,0,k<4?-4:10);if(k<4){F(x,23,700);x.fillText('feito',0,30)}x.restore()});t.needsUpdate=true};d();document.fonts?.load('900 30px Archivo').then(d);
  q.position.set(e.x,2.35,Z0+.13);cena.add(q);cena.add(new Peca().m('metal').add(caixa(3.76,2.06,.08,.03),'#aab1bf',e.x,2.35,Z0+.07).add(caixa(2.4,.05,.16,.02),'#aab1bf',e.x,1.3,Z0+.16).m('fosco').add(cil(.025,.025,.2),VM,e.x-.4,1.35,Z0+.18,0,0,PI/2).add(cil(.025,.025,.2),INK,e.x,1.35,Z0+.18,0,0,PI/2).malha())}
 if(e.tipo=='cabine'){sombra(g,0,0,1.3,1.3);m.m('metal').add(cil(.018,.018,1.35),'#20242e',.55,.7,.75).add(cil(.018,.018,.72),'#20242e',.29,1.36,.66,0,.32,1.35).add(cap(.07,.13),'#aab1bf',0,1.36,.52,.35).add(cap(.074,.03),AM,0,1.32,.505,.35).add(cil(.25,.27,.035),'#20242e',.55,.02,.75).add(cil(.035,.035,.44),'#aab1bf',0,.26,0).add(cil(.25,.27,.035),'#20242e',0,.02,0).m('tecido').add(cil(.26,.26,.09),VM,0,.5,0);
  const c=new Peca().m('metal'),x0=5.7,x1=9.8,z1=-6.5,cor='#20242e';for(const y of[.06,2.8])c.add(caixa(x1-x0+.1,.1,.1,.02),cor,(x0+x1)/2,y,z1).add(caixa(.1,.1,z1-Z0,.02),cor,x0,y,(z1+Z0)/2);for(const[a,b]of[[x0,z1],[x1,z1]])c.add(caixa(.1,2.85,.1,.02),cor,a,1.42,b);
  c.m('tecido');for(let a=0;a<7;a++)for(let b=0;b<5;b++)c.add(new THREE.ConeGeometry(.37,.2,4),(a+b)%2?PETR:'#2b6975',6.1+a*.55,.42+b*.55,Z0+.13,PI/2,PI/4,0);c.add(reta(4,.02,4.1),'#3a4256',7.75,.03,-8.65);cena.add(c.malha(1));
  const v=new THREE.MeshStandardMaterial({color:'#dff4f8',transparent:true,opacity:.14,roughness:.04,metalness:.1,depthWrite:false,side:2});const v1=new THREE.Mesh(new THREE.PlaneGeometry(4.1,2.7),v);v1.position.set(7.75,1.43,z1);const v2=new THREE.Mesh(new THREE.PlaneGeometry(4.3,2.7),v);v2.rotation.y=PI/2;v2.position.set(5.7,1.43,-8.65);cena.add(v1,v2);
  const lt=tela(1.5,.42,340,95,1),{x:k}=lt.userData;anim.push(t=>{const on=t%6<4.6;if(lt.userData.on===on)return;lt.userData.on=on;bg(k,340,95,on?VM:'#4a1a14');k.fillStyle='#fff';F(k,46);k.textAlign='center';k.fillText('Gravando',170,63);lt.userData.t.needsUpdate=true});lt.position.set(7.75,3.1,z1+.04);cena.add(lt);cena.add(new Peca().add(caixa(1.6,.52,.06,.03),INK,7.75,3.1,z1).malha())}
 if(e.tipo=='sofa'){sombra(g,0,-.1,3.6,2);m.m('tecido').add(caixa(2.5,.26,1,.09),'#c93320',0,.26,-.1);for(const s of[-1,1])m.add(caixa(1.1,.2,.82,.09),VM,s*.56,.47,0).add(caixa(1.1,.56,.26,.12),VM,s*.56,.8,-.46,-.12).add(caixa(.28,.62,1.02,.12),'#c93320',s*1.28,.44,-.1);m.add(caixa(2.5,.75,.2,.09),'#c93320',0,.6,-.62).add(caixa(.44,.42,.15,.07),AM,.78,.78,-.24,-.25,-.2).add(caixa(.42,.4,.15,.07),PETR,-.85,.77,-.24,-.25,.25).m('fosco');for(const a of[-1,1])for(const b of[-1,1])m.add(cil(.035,.025,.14),MAD,a*1.2,.07,-.1+b*.42);
  sombra(g,0,2.4,3.2,1.2);m.add(caixa(2.5,.4,.45,.03),MAD,0,.32,2.35);for(let k=0;k<3;k++)m.add(caixa(.76,.3,.03,.01),MADC,-.8+k*.8,.32,2.12);m.m('brilho').add(caixa(2.34,1.34,.07,.02),'#14181f',0,1.32,2.38);const t=tela(2.26,1.27,384,216,1.4);t.position.set(0,1.32,2.335);t.rotation.y=PI;g.add(t);liga(t,DES.revisao);
  sombra(g,0,1.15,1.6,1.1,.04);m.m('brilho').add(cil(.46,.46,.05,30),MADC,0,.38,1.15).m('metal');for(let k=0;k<3;k++)m.add(cil(.018,.018,.4),'#20242e',Math.sin(k*2.1)*.27,.19,1.15+Math.cos(k*2.1)*.27);m.m('brilho').add(torno([[0,0],[.1,0],[.19,.12],[.175,.12],[.09,.02],[0,.02]]),'#fffaf0',.1,.41,1.1);for(let k=0;k<14;k++)m.m('fosco').add(bolinha(.042),'#fff0bf',.1+Math.sin(k*2.4)*.09,.51+(k%3)*.03,1.1+Math.cos(k*2.4)*.09)}
 if(e.tipo=='reuniao')cadeira(e.cad);
 if(Object.keys(m.b).length)g.add(m.malha(1));
 if(gente){const em=e.tipo=='quadro',p=pessoa(e,!em);if(em)p.position.set(1.1,0,.95);g.add(p);e.p=p;
  anim.push(t=>{
   if(em){pisca(p,t);const c=t%14,w=suave((c-9)*1.2)*(1-suave((c-13)*1.2));p.rotation.y=vai(-.3,PI*.8,w);pose(p.d1,vai(-2+Math.sin(t*6)*.1,-.75+Math.sin(t*4)*.2,w),vai(-.5+Math.cos(t*6)*.12,-1,w));pose(p.e1,vai(.05,-.35,w),vai(-.35,-1.1,w));p.cab.rotation.set(vai(-.12,0,w),Math.sin(t)*.15,0)}
   else if(e.tipo=='cabine'){pisca(p,t);const f=t%6<4.6?1:0;p.cab.rotation.set(f?Math.sin(t*7)*.045:.08,Math.sin(t*.9)*.1,Math.sin(t*1.4)*.05);pose(p.e1,-.5+Math.sin(t*2.3)*.18,-1.3+Math.sin(t*3)*.2);pose(p.d1,-.55+Math.cos(t*1.9)*.22,-1.2)}
   else if(e.tipo=='reuniao'){pisca(p,t);const eu=['direcao','cenarios','descricao'].indexOf(e.id),v=Math.floor(t/5)%3,k=suave((t%5)*2),fala=v==eu;const alvoY=fala?Math.sin(t*.9)*.35:[[0,.75,-.75],[-.8,0,-.25],[.8,.25,0]][eu][v];p.cab.rotation.y+=(alvoY-p.cab.rotation.y)*(calmo?1:.06);p.cab.rotation.x=fala?Math.sin(t*5)*.05:.04+Math.max(0,Math.sin(t*2.4+eu*2))*.07;if(fala){pose(p.e1,-.75+Math.sin(t*2.6)*.25*k,-1.1+Math.sin(t*3.1)*.3,-.2);pose(p.d1,-.8+Math.cos(t*2.2)*.25*k,-1.2+Math.cos(t*2.9)*.3,.2)}else{pose(p.e1,-.72,-1.15,.1);pose(p.d1,-.72+(eu==2?Math.sin(t*9)*.04:0),-1.15,-.1)}}
   else if(e.tipo=='sofa'){pisca(p,t);p.position.set(-.5,.02,.05);const c=t%8,s=suave((c-5)*2)*(1-suave((c-6.6)*2));p.cab.rotation.set(.02,Math.sin(t*.4)*.1,0);pose(p.e1,-.45,-.85);pose(p.d1,vai(-.7,-.9,s),vai(-.7,-2.1,s),vai(.13,-.1,s))}
   else{digita(p,t);if(e.som){p.cab.rotation.x=Math.sin(t*6)*.12;p.position.y=Math.abs(Math.sin(t*3))*.02}}
  })}
 cena.add(g)}

await passo(74);
/* salas */
const paredes=[],vidro=new THREE.MeshStandardMaterial({color:'#dff2f6',transparent:true,opacity:.13,roughness:.05,metalness:.1,depthWrite:false,side:2});
function parede(x1,z1,x2,z2,cor,porta,op={}){const L=Math.hypot(x2-x1,z2-z1),g=new THREE.Group(),m=new Peca(),h=op.h||2.15,b=op.b??.8,fr=op.fr||'#20242e',y0=op.y||0;g.position.set((x1+x2)/2,y0,(z1+z2)/2);g.rotation.y=-Math.atan2(z2-z1,x2-x1);
 const pd=porta?1.35:0,trechos=porta?[[-L/2,-pd/2],[pd/2,L/2]]:[[-L/2,L/2]];trechos.forEach(([a,c])=>{const w=c-a,q=(a+c)/2;if(b)m.add(caixa(w,b,.11,.02),cor,q,b/2,0);m.add(reta(w,.07,.1),fr,q,h,0);if(b)m.add(reta(w,.05,.13),fr,q,b,0);for(const k of[a,c])m.add(reta(.08,h,.1),fr,k,h/2,0);const n=Math.max(1,Math.round(w/1.4));for(let k=1;k<n;k++)m.add(reta(.04,h-b,.07),fr,a+w*k/n,(h+b)/2,0);const v=new THREE.Mesh(new THREE.PlaneGeometry(w,h-b),vidro);v.position.set(q,(h+b)/2,0);g.add(v)});
 g.add(m.malha(1));cena.add(g);paredes.push({g,x:(x1+x2)/2,z:(z1+z2)/2});return g}
const placa=(txt,cor,w=2.3)=>{const t=tela(w,.42,Math.round(w*170),71,1.5,{side:2}),d=()=>{const{x,W,H}=t.userData;x.fillStyle=cor;x.fillRect(0,0,W,H);x.fillStyle='#fff';F(x,44);x.textAlign='center';x.fillText(txt,W/2,52);t.userData.t.needsUpdate=true};d();document.fonts?.load('900 40px Archivo').then(d);return t};
EQUIPE.forEach((e,i)=>{if(!e.cor)return;const c=i%4,l=i>>2,a=e.cx-2.15,b=e.cx+2.15,z0=e.cz-2.15,z1=e.cz+2.15;
 if(l){const g=parede(a,z0,b,z0,e.cor),p=placa(e.n,e.cor);p.position.set(0,1.88,.07);g.add(p)}else if(e.tipo!='cabine'){const p=placa(e.n,e.cor);p.position.set(e.cx,e.tipo=='quadro'?3.72:1.95,Z0+.07);cena.add(p)}
 if(l==4)parede(a,z1,b,z1,e.cor);
 if(c==0)parede(b,z0,b,z1,e.cor,1);if(c==1){parede(a,z0,a,z1,e.cor,1);parede(b,z0,b,z1,e.cor)}if(c==2)parede(b,z0,b,z1,e.cor,1);if(c==3&&e.tipo!='cabine')parede(a,z0,a,z1,e.cor,1);
 /* um pouco de personalidade em cada sala */
 const m=new Peca(),q=e.cx+1.62,w=e.cz-1.62;if(e.tipo!='cabine'){sombra(cena,q,w,1.1,1.1);if(i%3==0){m.add(torno([[0,0],[.17,0],[.24,.4],[.2,.4],[0,.34]]),i%2?AM:CREME,q,0,w);for(let k=0;k<13;k++){const n=k*2.4,h=.55+(k%5)*.14;m.add(bola(.21),['#2c7a45','#3b9a58','#23693c','#56ad5b'][k%4],q+Math.sin(n)*.2,.35+h*.8,w+Math.cos(n)*.2,Math.cos(n)*.7,n,-Math.sin(n)*.7,.6,.12,1.2)}}
  else if(i%3==1){m.add(caixa(.78,1.5,.36,.02),MAD,q-.05,.75,w-.22);for(let k=0;k<4;k++){m.add(reta(.68,.3,.05),'#5d3518',q-.05,.24+k*.36,w-.04);let u=q-.36;while(u<q+.24){const n=.05+ac()*.05,h=.18+ac()*.1;m.add(reta(n,h,.05),livros[Math.floor(ac()*8)],u+n/2,.1+k*.36+h/2,w-.01);u+=n+.008}}}
  else{m.add(cil(.17,.19,.04),'#20242e',q,.02,w).add(cil(.018,.018,1.75),'#20242e',q,.9,w).add(torno([[.1,.3],[.24,0],[.22,0],[.08,.28]]),i%2?VM:AM,q,1.7,w).m('luz').add(bolinha(.08),'#fff0c4',q,1.76,w)}const g=m.malha(1);cena.add(g);paredes.push({g,x:q,z:w})}});
await passo(84);
/* ---- a sala do dono: maior, elevada e dourada ---- */
{const x0=-5.4,x1=5.4,z0=12.35,z1=19.25,cx=0,cz=(z0+z1)/2,w=x1-x0,d=z1-z0,OURO='#f0b429',m=new Peca();
 m.add(caixa(w+.5,.12,d+.3,.03),'#5d3518',cx,.06,cz).add(caixa(w+.1,.13,d,.03),'#d99a55',cx,.185,cz).m('metal').add(caixa(w+.2,.12,.12,.03),OURO,cx,.235,z1+.01);for(const q of[x0,x1])m.add(caixa(.12,.12,d,.03),OURO,q,.235,cz);
 cena.add(m.malha());
 /* parede do fundo com as capas dos vídeos */
 const fundo=new THREE.Group(),mf=new Peca();cena.add(fundo);paredes.push({g:fundo,x:cx,z:z0});mf.m('fosco').add(caixa(w,2.75,.2,.03),'#d2402a',cx,1.6,z0).m('metal').add(caixa(w+.1,.1,.28,.02),OURO,cx,3,z0).add(caixa(w,.07,.24,.02),OURO,cx,.32,z0);
 fundo.add(mf.malha());
 ['depois_do_pix','o_caminho_da_energia','sono_depois_do_almoco','aviao_sem_motor'].forEach((a,i)=>{const X1=[-4.35,-2.75,2.75,4.35][i],t=tela(1.36,.765,320,180);t.position.set(X1,1.62,z0+.16);const im=new Image;im.onload=()=>{t.userData.x.drawImage(im,0,0,320,180);t.userData.t.needsUpdate=true};im.src='t/'+a+'.jpg';fundo.add(t);fundo.add(new Peca().m('metal').add(caixa(1.5,.9,.06,.02),OURO,X1,1.62,z0+.12).malha())});
 const pl=placa('Sua sala',OURO,3.4);pl.material.toneMapped=false;pl.scale.setScalar(1.05);pl.position.set(0,2.35,z0+.13);{const u=pl.userData,d2=()=>{u.x.fillStyle=OURO;u.x.fillRect(0,0,u.W,u.H);u.x.fillStyle=INK;F(u.x,50);u.x.textAlign='center';u.x.fillText('Sua sala',u.W/2,54);u.t.needsUpdate=true};d2();document.fonts?.load('900 40px Archivo').then(d2)}fundo.add(pl);
 /* placa do canal: prateleira com troféu */
 const n=new Peca();n.m('fosco').add(caixa(2.6,.07,.4,.02),'#7a4323',0,1.05,z0+.3).m('metal').add(torno([[0,0],[.16,0],[.15,.05],[.04,.1],[.04,.22],[.17,.36],[.19,.56],[.17,.56],[.14,.38],[0,.28]]),OURO,0,1.09,z0+.32).add(aro(.09,.018),OURO,.2,1.55,z0+.32).add(aro(.09,.018),OURO,-.2,1.55,z0+.32).m('fosco');for(let k=0;k<9;k++)n.add(reta(.07,.26+(k%3)*.05,.2),livros[k%8],-1.15+k*.085,1.22+(k%3)*.025,z0+.3).add(reta(.07,.26+(k%4)*.04,.2),livros[(k+3)%8],.5+k*.075,1.22+(k%4)*.02,z0+.3);fundo.add(n.malha(1));n.b={};
 /* sofá de visita e mesinha */
 const sx=-3.7,sz=16.6;n.m('tecido').add(caixa(1.05,.3,2.5,.09),'#f6ead0',sx,.45,sz).add(caixa(.3,.8,2.5,.12),'#f6ead0',sx-.48,.75,sz).add(caixa(1.05,.55,.28,.1),'#f6ead0',sx,.55,sz-1.3).add(caixa(1.05,.55,.28,.1),'#f6ead0',sx,.55,sz+1.3).add(caixa(.18,.44,.46,.07),AM,sx-.25,.88,sz-.75,0,0,.3).add(caixa(.18,.44,.46,.07),VM,sx-.25,.88,sz+.75,0,0,.3).m('metal').add(cil(.48,.48,.05,28),OURO,sx+1.35,.66,sz).add(cil(.05,.05,.4),OURO,sx+1.35,.45,sz).add(cil(.3,.3,.03,20),OURO,sx+1.35,.27,sz);
 for(const[a,b]of[[4.7,13.2],[4.7,18.5],[-4.7,18.7]]){n.m('metal').add(torno([[0,0],[.26,0],[.36,.55],[.3,.55],[0,.48]]),OURO,a,.25,b).m('fosco');for(let k=0;k<17;k++){const u=k*2.4,h=.7+(k%6)*.18;n.add(bola(.3),['#2c7a45','#3b9a58','#23693c','#56ad5b'][k%4],a+Math.sin(u)*.32,.55+h,b+Math.cos(u)*.32,Math.cos(u)*.75,u,-Math.sin(u)*.75,.6,.12,1.25)}}
 cena.add(n.malha(1));
 /* tapete */
 {const p=papel(768,560),g=p.x;g.fillStyle='#8f1f10';g.fillRect(0,0,768,560);g.strokeStyle=OURO;g.lineWidth=14;g.strokeRect(24,24,720,512);g.lineWidth=4;g.strokeRect(48,48,672,464);for(let i=0;i<13;i++)for(let j=0;j<9;j++){g.fillStyle=(i+j)%2?'rgba(240,180,41,.85)':'rgba(255,236,190,.5)';const a=84+i*50,b=80+j*50;g.beginPath();g.moveTo(a,b-10);g.lineTo(a+10,b);g.lineTo(a,b+10);g.lineTo(a-10,b);g.fill()}for(let k=0;k<560;k+=3){g.fillStyle='rgba(0,0,0,.05)';g.fillRect(0,k,768,1)}const t=new THREE.Mesh(new THREE.PlaneGeometry(6.2,4.6),new THREE.MeshStandardMaterial({map:p.t,roughness:1,envMapIntensity:.4}));t.rotation.x=-PI/2;t.position.set(1.2,.262,16.1);t.receiveShadow=true;cena.add(t)}
 /* vidro com moldura dourada dos lados, frente aberta */
 parede(x0,z0,x0,z1,'#7a4323',1,{fr:OURO,h:2.3,b:.35,y:.25});parede(x1,z0,x1,z1,'#7a4323',0,{fr:OURO,h:2.3,b:.35,y:.25});
 /* brilho em volta */
 const h=papel(256,160),q2=h.x.createRadialGradient(128,80,30,128,80,128);q2.addColorStop(0,'rgba(255,205,90,.95)');q2.addColorStop(.6,'rgba(255,190,60,.45)');q2.addColorStop(1,'rgba(255,180,40,0)');h.x.fillStyle=q2;h.x.fillRect(0,-48,256,256);const br=new THREE.Mesh(new THREE.PlaneGeometry(15.4,7.5),new THREE.MeshBasicMaterial({map:h.t,transparent:true,opacity:.5,depthWrite:false,toneMapped:false,blending:THREE.AdditiveBlending}));br.rotation.x=-PI/2;br.position.set(cx,.045,cz);cena.add(br);anim.push(t=>br.material.opacity=(calmo?.5:.42+Math.sin(t*1.6)*.16))}
/* paredes que ficam entre a câmera e quem você está vendo somem */
ouvir.limpa=()=>{const e=sel<0?null:EQUIPE[sel];paredes.forEach(p=>{p.g.visible=true;if(!e)return;const a=o.az,dx=p.x-o.alvo.x,dz=p.z-o.alvo.z,f=dx*Math.sin(a)+dz*Math.cos(a),l=Math.abs(dx*Math.cos(a)-dz*Math.sin(a));if(f>.35&&f<o.dist*1.1&&l<4.2)p.g.visible=false})};
await passo(88);
/* gato dormindo no tapete */
{const g=new THREE.Group(),c='#e08a3c',m=new Peca().m('tecido').add(bola(.3),c,0,.19,0,0,0,0,1.25,.68,.95).add(bola(.17),c,.3,.2,.16,0,0,0,1,.88,1).add(new THREE.ConeGeometry(.06,.12,4),c,.26,.37,.1,0,0,.15).add(new THREE.ConeGeometry(.06,.12,4),c,.36,.36,.24,.2,0,-.1).add(bolinha(.07),'#fff3e0',.42,.16,.24).add(aro(.34,.055,2.6),c,0,.08,.02,PI/2,0,.6);for(let i=0;i<4;i++)m.add(aro(.21,.022,2),'#b5631f',-.2+i*.11,.17,0,0,PI/2,.57);
 g.add(m.malha());g.position.set(3.5,.29,17.6);g.rotation.y=.5;sombra(cena,3.5,17.6,1.2,1,.3);cena.add(g);anim.push(t=>g.scale.set(1,1+Math.sin(t*1.6)*.045,1))}

/* entregador: leva o vídeo de etapa em etapa */
{const e={roupa:AM,pele:'#b97b52',cab:'#1a120d',corte:'curto',capuz:1,manga:1,cracha:0,tenis:VM},p=pessoa(e,false);p.scale.setScalar(1.12);p.add(new Peca().add(caixa(.5,.32,.36,.03),MADC,0,1.27,.46).add(reta(.1,.325,.365),VM,0,1.27,.46).malha());cena.add(p);const sb=sombra(cena,0,0,1.2,1.2);
 const ida=[[-4.95,-8.6],[-4.95,-4.3],[-4.95,0],[-4.95,4.3],[-4.95,8.6],[-4.95,11.4],[-6.6,11.4],[-6.6,15.6],[-6.6,11.4],[0,11.4],[4.95,11.4],[4.95,8.6],[4.95,4.3],[4.95,0],[4.95,-4.3],[4.95,-8.6]],R=[...ida,...ida.slice(1,-1).reverse()].map(a=>V(a[0],0,a[1]));let k=0,u=0,pausa=0,ang=0,ant=0;
 anim.push(t=>{const dt=Math.min(.05,Math.max(0,t-ant));ant=t;const d=R[k].distanceTo(R[(k+1)%R.length]);pisca(p,t);pose(p.e1,-.62,-1);pose(p.d1,-.62,-1);
  if(pausa>0)pausa-=dt;else{u+=dt*1.5/d;if(u>=1){u=0;k=(k+1)%R.length;pausa=1.2}}const w=R[k],q=R[(k+1)%R.length],an=pausa>0?0:1;p.position.lerpVectors(w,q,u);p.position.y=an*Math.abs(Math.sin(t*6.5))*.045;p.p1.rotation.x=an*Math.sin(t*6.5)*.55;p.p2.rotation.x=-an*Math.sin(t*6.5)*.55;sb.position.set(p.position.x,.035,p.position.z);
  let al=Math.atan2(q.x-w.x,q.z-w.z)-ang;al=Math.atan2(Math.sin(al),Math.cos(al));ang+=al*.1;p.rotation.y=ang})}

/* poeira no facho de sol */
let pó;{const n=90,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([-X+ac()*8,.4+ac()*4,Z0+ac()*ZL],i*3);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));pó=new THREE.Points(g,new THREE.PointsMaterial({color:'#ffe9b8',size:.045,transparent:true,opacity:.65,depthWrite:false}));cena.add(pó);anim.push(t=>{pó.position.y=Math.sin(t*.25)*.3;pó.position.z=Math.sin(t*.13)*.4})}

await passo(92);
/* fachos de sol pelas janelas e luz das luminárias no chão */
const fachos=new THREE.Group(),pocas=new THREE.Group();cena.add(fachos,pocas);
{const p=papel(8,128),g=p.x.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(255,214,140,.9)');g.addColorStop(1,'rgba(255,190,110,0)');p.x.fillStyle=g;p.x.fillRect(0,0,8,128);const mt=new THREE.MeshBasicMaterial({map:p.t,transparent:true,opacity:.075,blending:THREE.AdditiveBlending,depthWrite:false,side:2,toneMapped:false});
 jan.forEach(z=>{for(let k=-3;k<=3;k++){const a=z+k*.6,b=new THREE.BufferGeometry(),q=y=>[-X+y,0,a-y*.47];b.setAttribute('position',new THREE.Float32BufferAttribute([-X,4.1,a,-X,1.05,a,...q(4.1),...q(1.05)],3));b.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,1,1,0,0,1,0],2));b.setIndex([0,1,2,1,3,2]);fachos.add(new THREE.Mesh(b,mt))}});
 const h=papel(128,128),r=h.x.createRadialGradient(64,64,2,64,64,64);r.addColorStop(0,'rgba(255,205,130,1)');r.addColorStop(.35,'rgba(255,180,95,.42)');r.addColorStop(1,'rgba(255,160,70,0)');h.x.fillStyle=r;h.x.fillRect(0,0,128,128);const mp=new THREE.MeshBasicMaterial({map:h.t,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}),ms=new THREE.SpriteMaterial({map:h.t,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
 lamp.forEach(({x,z})=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(5.4,5.4),mp);m.rotation.x=-PI/2;m.position.set(x,.05,z);pocas.add(m);const q=new THREE.Sprite(ms);q.scale.setScalar(1.7);q.position.set(x,ALT-1.25,z);lum.add(q);q.userData.noite=1});
 const az=h=>new THREE.SpriteMaterial({map:h.t,color:'#9fc4ff',transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}),ma=az(h);telas.forEach(({m})=>{const q=new THREE.Sprite(ma);q.scale.setScalar(2.4);m.getWorldPosition(q.position);pocas.add(q)})}
/* anel de quem está trabalhando agora na produção real */
const anel=new THREE.Mesh(new THREE.RingGeometry(1.35,1.6,48),new THREE.MeshBasicMaterial({color:AM,transparent:true,opacity:.9,side:2,toneMapped:false,depthWrite:false}));anel.rotation.x=-PI/2;anel.position.y=.06;anel.visible=false;cena.add(anel);
anim.push(t=>{const e=ouvir.agora?.();anel.visible=!!e;if(e){anel.position.set(e.g.position.x,.07,e.g.position.z);const k=(t%1.8)/1.8;anel.scale.setScalar(.8+k*.6);anel.material.opacity=1-k}});
/* sombra ambiente calculada de antemão */
fetch('ao.bin').then(r=>r.ok?r.arrayBuffer():0).then(b=>{if(!b)return;const a=new Uint8Array(b);let n=0;FIXOS.forEach(m=>n+=m.geometry.attributes.position.count);if(n!=a.length)return console.warn('sombra desatualizada',n,a.length);let k=0;FIXOS.forEach(m=>{const c=m.geometry.attributes.color;for(let i=0;i<c.count;i++){const f=.2+.8*Math.pow(a[k++]/255,1.15);c.setXYZ(i,c.getX(i)*f,c.getY(i)*(f*.97+.03*f*f),c.getZ(i)*(f*.93+.07*f*f))}c.needsUpdate=true});mSombra.opacity=.35}).catch(()=>{});
[['ao_piso.jpg','p','m'],['ao_tijolo.jpg','q','n']].forEach(([u,p,m])=>{const g=new Image;g.onload=()=>{const c=CHAO[p];c.x.globalCompositeOperation='multiply';c.x.imageSmoothingQuality='high';c.x.drawImage(g,0,0,c.c.width,c.c.height);c.x.globalCompositeOperation='source-over';CHAO[m].material.map.needsUpdate=true};g.src=u});
globalThis.assar=()=>{cena.updateMatrixWorld(true);const T=[],P=[],v=new THREE.Vector3,nm=new THREE.Matrix3,mats=new Set(Object.values(MAT));mats.delete(MAT.luz);cena.traverse(o=>{if(!o.isMesh||!mats.has(o.material))return;for(let q=o;q;q=q.parent)if(q===lum)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);T.push(v.x,v.y,v.z)}});T.push(-11,0,-12,11,0,-12,11,0,21,-11,0,-12,11,0,21,-11,0,21,-11,0,Z0,11,0,Z0,11,ALT,Z0,-11,0,Z0,11,ALT,Z0,-11,ALT,Z0);
 FIXOS.forEach(o=>{const p=o.geometry.attributes.position,n=o.geometry.attributes.normal;nm.getNormalMatrix(o.matrixWorld);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();P.push(v.x,v.y,v.z)}});
 const b=a=>{const u=new Uint8Array(new Float32Array(a).buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};return[b(T),b(P)]};
/* dia e noite */
function clima(noite){document.documentElement.dataset.hora=noite?'noite':'dia';
 rend.toneMappingExposure=noite?1.05:1.12;hemi.color.set(noite?'#6f7fc4':'#fff4e2');hemi.groundColor.set(noite?'#3a2320':'#c98d60');hemi.intensity=noite?[.55,.75,1.3][NIVEL]:NIVEL>1?1.5:1.05;
 sol.color.set(noite?'#8fa5ff':'#ffdba8');sol.intensity=noite?.5:3.9;sol.position.set(noite?-12:-15,15,ZM+(noite?9:7));sol.target.position.set(0,0,ZM);sol.target.updateMatrixWorld();
 for(const k in MAT)if(MAT[k].isMeshStandardMaterial)MAT[k].envMapIntensity=(k=='tecido'?.55:1)*(noite?.32:.9);
 cena.traverse(o=>{if(o.material?.map&&o.material.isMeshStandardMaterial)o.material.envMapIntensity=noite?.22:.6});
 lamp.forEach(({b,l})=>{if(l){l.visible=noite;l.intensity=30}b.material.color.set(noite?'#fff0c4':'#e9dcc0')});halo.material.opacity=noite?1:.28;pó.visible=!noite&&!calmo;fachos.visible=!noite;pocas.visible=noite;lum.traverse(o=>{if(o.userData.noite)o.visible=noite});ceu(noite)}
{const h=new Date().getHours();ouvir.noite=h>=18||h<6;ouvir.clima=()=>clima(ouvir.noite);clima(ouvir.noite)}

await passo(96);
/* ---- câmera ---- */
let az=.5,po=.8,dist=50,alvo=V(0,.8,ZM),o={az,po,dist,alvo:alvo.clone()},zoom=1,L=1,A=1,giro=0;
const cantos=[];for(const x of[-X-.4,X+.4])for(const z of[Z0-.3,Z1+.4])cantos.push(V(x,-.5,z));cantos.push(V(-X,ALT+.1,Z0),V(X,ALT+.1,Z0),V(-X,ALT+.1,Z1));
const poe=(a,p,d,t)=>{cam.position.set(t.x+Math.sin(a)*Math.sin(p)*d,t.y+Math.cos(p)*d,t.z+Math.cos(a)*Math.sin(p)*d);cam.lookAt(t);cam.updateMatrixWorld()};
function enquadra(){const alto=L<A;o.az=alto?.14:1.0;o.po=alto?.7:.9;let t=V(0,.8,ZM),d=30;
 for(let i=0;i<14;i++){poe(o.az,o.po,d,t);let a=9,b=-9,c=9,e=-9;cantos.forEach(q=>{const v=q.clone().project(cam);a=Math.min(a,v.x);b=Math.max(b,v.x);c=Math.min(c,v.y);e=Math.max(e,v.y)});
  const top=1-2*TOPO()/A,bot=-1+2*BASE()/A,s=Math.max((b-a)/1.97,(e-c)/(top-bot)),h=Math.tan(rad(cam.fov/2))*d;
  t.add(V(1,0,0).applyQuaternion(cam.quaternion).multiplyScalar((a+b)/2*h*cam.aspect)).add(V(0,1,0).applyQuaternion(cam.quaternion).multiplyScalar(((c+e)/2-(top+bot)/2)*h));d*=s}
 o.alvo.copy(t);o.dist=d}
const TOPO=()=>L<A?sel<0?204:76:96,BASE=()=>L<A?sel<0?(dica?218:248):252:sel<0?110:110;
const CAM={reuniao:[.5,1.02,8.6],mesa:[1.2,1.08,7.6],dono:[.42,1.0,17],laptop:[.62,1.2,7.2],cabine:[.42,1.36,7.6],quadro:[.42,1.22,10.4],sofa:[1.02,1.12,10]};
ouvir.focar=()=>{focar0();ouvir.limpa()};const focar0=()=>{zoom=1;giro=0;if(sel<0)return enquadra();const e=EQUIPE[sel],[a,p,d]=e.cam||CAM[e.tipo];o.alvo.copy(e.g.localToWorld(V(e.tipo=='quadro'?.3:0,e.tipo=='quadro'?1.65:1.02,e.tipo=='sofa'?1:e.tipo=='reuniao'?.7:.5)));o.az=a;o.po=p;o.dist=d*(L<A?1.32:1.15);const h=Math.tan(rad(cam.fov/2))*o.dist,dy=(BASE()-TOPO())/A*h;o.alvo.y-=dy*Math.sin(p);o.alvo.x-=dy*Math.cos(p)*-Math.sin(a)*-1*0;return};
const tam=()=>{const b=$('cena');L=b.clientWidth;A=b.clientHeight;if(!L||!A)return;rend.setSize(L,A,false);cam.aspect=L/A;cam.updateProjectionMatrix();ouvir.focar()};
cena.updateMatrixWorld(true);const ro=new ResizeObserver(tam);ro.observe($('cena'));tam();az=o.az+.75;po=o.po+.32;dist=o.dist*.55;alvo.copy(o.alvo);if(calmo){az=o.az;po=o.po;dist=o.dist}

/* toque */
const dedos=new Map();let mexeu=0,pin=0;const cv=$('c');
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);dedos.set(e.pointerId,[e.clientX,e.clientY]);if(dedos.size==1)mexeu=0;pin=0;pararPasseio()};
cv.onpointermove=e=>{const a=dedos.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];dedos.set(e.pointerId,[e.clientX,e.clientY]);mexeu+=Math.abs(dx)+Math.abs(dy);
 if(dedos.size==1){o.az=Math.min(1.75,Math.max(-.15,o.az-dx*.007));o.po=Math.min(1.42,Math.max(.2,o.po-dy*.005))}
 else{const[p,q]=[...dedos.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(pin)zoom=Math.min(1.5,Math.max(.2,zoom*pin/d));pin=d;const k=o.dist*zoom*.0006;o.alvo.add(V(-dx*k,0,0).applyAxisAngle(V(0,1,0),az)).add(V(0,0,-dy*k*1.3).applyAxisAngle(V(0,1,0),az));o.alvo.x=Math.min(X,Math.max(-X,o.alvo.x));o.alvo.z=Math.min(Z1,Math.max(Z0,o.alvo.z))}};
const raio=new THREE.Raycaster();
cv.onpointerup=cv.onpointercancel=e=>{dedos.delete(e.pointerId);pin=0;if(e.type=='pointerup'&&mexeu<8&&!dedos.size){const b=cv.getBoundingClientRect();raio.setFromCamera(new THREE.Vector2((e.clientX-b.left)/L*2-1,1-(e.clientY-b.top)/A*2),cam);const h=raio.intersectObjects(EQUIPE.map(q=>q.g),true)[0];if(h){let q=h.object;while(q&&!EQUIPE.some(w=>w.g===q))q=q.parent;ir(EQUIPE.findIndex(w=>w.g===q))}}};
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.min(1.5,Math.max(.2,zoom*Math.exp(e.deltaY*.001)))},{passive:false});

/* nomes */
EQUIPE.forEach((e,i)=>{const b=el('button',e.n);b.className='tag'+(e.tipo=='dono'?' voce':'');b.onclick=()=>{pararPasseio();ir(i)};$('tags').append(b);e.tag=b;e.topo=e.p?e.p.localToWorld(V(0,e.tipo=='quadro'?2.5:2,0)):e.g.localToWorld(V(0,2,.8))});
const v=V(0,0,0);
function nomes(){const s=sel<0&&(L<A||$('folha').hidden);const todos=L>A||zoom<.78;EQUIPE.forEach(e=>{e.tag.style.visibility=s?'visible':'hidden';if(!s)return;e.tag.classList.toggle('mudo',!todos&&e.tipo!='dono'&&!e.tag.classList.contains('agora'));v.copy(e.topo).project(cam);const w=e.tag.offsetWidth;e.tag.style.transform=`translate(${Math.min(L-w-4,Math.max(4,(v.x+1)/2*L-w/2))}px,${(1-v.y)/2*A-25}px)`})}

let ult=0,qt=0,lento=0,prox=0,estavel=0;const RITMO=[0,1000/31,1000/21][NIVEL];
function quadro(ms){if(RITMO&&ms<prox)return void requestAnimationFrame(quadro);prox=Math.max(ms,prox+RITMO)-(ms-prox>RITMO*3?0:0);if(estavel<90&&++estavel==90)guarda('abrindo',0);if(!$('folha').hidden&&L<A){ult=ms/1000;return void requestAnimationFrame(quadro)}const t=ms/1000,cru=t-ult,dt=Math.min(.1,cru);ult=t;const k=calmo?1:1-Math.exp(-dt*(sel<0?2.4:3));
 if(cru>[.04,.05,.07][NIVEL]&&cru<.5){if(++lento>50&&dpr>1.1){dpr=Math.max(1,dpr-.4);rend.setPixelRatio(dpr);rend.setSize(L,A,false);lento=0}}else lento=Math.max(0,lento-1);
 if(sel>=0&&!calmo&&!dedos.size)giro+=dt;const bal=sel>=0?Math.sin(giro*.35)*.16:0;
 az+=(o.az+bal-az)*k;po+=(o.po-po)*k;dist+=(o.dist*zoom-dist)*k;alvo.lerp(o.alvo,k);poe(az,po,dist,alvo);
 const q=calmo?2:t;anim.forEach(f=>f(q));
 for(let i=0;i<(calmo?telas.length:1);i++){const{m,f}=telas[qt++%telas.length],u=m.userData;u.x.textAlign='left';f(u.x,u.W,u.H,q);u.t.needsUpdate=true}
 lum.visible=sel<0;rend.shadowMap.autoUpdate=false;rend.shadowMap.needsUpdate=calmo||qt%[3,4,9][NIVEL]==0;rend.render(cena,cam);nomes();requestAnimationFrame(quadro)}
$('aviso')?.remove();requestAnimationFrame(quadro);atualizar();setTimeout(()=>guarda('abrindo',0),6000);

rot();
}catch(err){console.error(err);guarda('abrindo',0);sem3d('O 3D não abriu neste aparelho ('+String(err?.message||err).slice(0,80)+'). O resto do aplicativo funciona normalmente.')}};
