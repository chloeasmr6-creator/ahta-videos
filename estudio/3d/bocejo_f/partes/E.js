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
