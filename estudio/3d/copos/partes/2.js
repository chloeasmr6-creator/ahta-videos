/* ===== DESAFIO 4: olho na bolinha (jogo dos copos no parque à noite) ===== */
const conta=(p,x,y,z,s,A,passo)=>{const N=['3','2','1'].map((c,i)=>{const o=letraN(p,c,['#ff4a4a','#ffc42e','#ffffff'][i]);o.position.set(x,y,z);o.traverse(q=>{q.renderOrder=25;if(q.material)q.material.depthTest=false});return o});return t=>N.forEach((o,i)=>{const a=A+i*passo,k=mola(t,a,.3)*(t<a+passo-.03?1:0);pop(o,s*k);o.rotation.z=.08*Math.sin(t*9)})};
const Y0=1;/* altura do tampo */
const copoG=(r=.44,h=.92)=>tor([[0,h],[r*.6,h],[r*.62,h],[r*.66,h-.012],[r*.69,h-.045],[r*.7,h-.08],[r*.705,h-.1],[r*.9,.14],[r*.93,.1],[r,.09],[r,.0],[r*.9,.0],[r*.86,.1],[r*.62,h-.12],[0,h-.1]].reverse(),44);
const copo=(p,cor,r=.44,h=.92,neon)=>{const g=gr(p),m=neon?M('#141a30',.35,.2):M(cor,.32,.12),b=neon?emis(cor,.8):M('#fff6df',.4);add(g,copoG(r,h),m);const ra=y=>mix(r*.9,r*.7,cl((y-.14)/(h-.23)));for(const[y,w]of[[h*.42,.13],[h*.66,.05]]){const f=add(g,cy(ra(y+w/2)+.012,ra(y-w/2)+.012,w,44),b,0,y,0);f.castShadow=false}const a=add(g,ro(r*.965,.045,PI*2,44),neon?b:M('#ffc42e',.3,.4),0,.05,0,{rx:PI/2});return{g,m,b,h}};
const bolaJ=(p,r=.24)=>{const g=gr(p);const m=emis('#ffe02e',.28);add(g,bo(r,32,24),m);const v=M('#ff3f4a',.4);add(g,ro(r*.985,r*.1,PI*2,48),v,0,0,0,{rx:PI/2+.35});for(const k of[-1,1])add(g,bo(r*.42,20,14),v,0,k*r*.68,-k*r*.24);return g};
const papel=(p,n,A,x,y,z,F=1)=>{const C7=['#ff4a4a','#ffd23e','#4be08a','#4ab8ff','#ff6fc0'],L=[];for(let i=0;i<n;i++){const o=add(p,bx(.07,.11,.012,.004),M(C7[i%5],.6,0,{side:2}));o.castShadow=false;L.push(o)}return t=>L.forEach((o,i)=>{const u=t-A;o.visible=u>0&&u<1.9;if(!o.visible)return;const a=hs(i,31)*6.283,v=(1+1.7*hs(i,32))*F,k=1-Math.exp(-2.2*u);o.position.set(x+Math.cos(a)*v*k*.75,y+(1.4+1.6*hs(i,33))*F*k-1.5*u*u*.55,z+Math.sin(a)*v*k*.6);o.rotation.set(u*9+i,u*7+i*2,i);o.scale.setScalar(1-sm(1.4,1.9,u))})};
/* o parque: roda-gigante, tendas, varal de luzes, chão */
const TEMA={azul:['#101b52','#3a3f9e','#b0528e','#8a2f4a','#d9363e'],roxo:['#2a0f52','#7a2f9e','#ff7a6a','#1f6f8a','#12a0a0'],verde:['#06303c','#0f6f7a','#ffc46a','#5a3a86','#7a3fd0'],neon:['#04060f','#0a0f28','#141a40','#0b0f22','#10142c'],final:['#240a3c','#8a1f6a','#ff9a4a','#2a2f6a','#ff8a1f']};
const parque=(S,k,o={})=>{const[a,b,c,ch,toa]=TEMA[k],p=S.s,esc=k=='neon';S.amb('noite',{a,b,c,si:esc?.9:2.4,hi:esc?.35:1.05,sol:esc?'#7f8cff':'#ffe2c0',hc:esc?'#4a5ad0':'#d8ccff',hg:'#5a3050',e:esc?.12:.45,x:1.08,d:[24,62,40],raio:5.5,foco:[0,1,0],n:.8});
 chao(p,ch,80);
 /* roda-gigante */
 const rg=gr(p,3.4,6.1,-13),ro2=gr(rg),me=M('#f2ecff',.4,.3);add(ro2,ro(4.3,.09,PI*2,64),me);add(ro2,ro(3.7,.05,PI*2,64),me);const G=[],CR5=['#ff4a5a','#ffd23e','#3fd08a','#4ab0ff','#ff7ac0','#ff9a3a','#9a7aff','#5fe0e0'];for(let i=0;i<8;i++){const an=i*PI/4;add(ro2,cap(.05,4.2,6,8),me,Math.cos(an)*2.15,Math.sin(an)*2.15,0,{rz:an-PI/2});const g=gr(ro2,Math.cos(an)*4.3,Math.sin(an)*4.3,.2);add(g,bo(.62,22,16),M(CR5[i],.5),0,-.45,0,{s:[1,.8,.8]});add(g,con(.72,.45,20),M('#fff6df',.6),0,.25,0);G.push(g);for(let j=0;j<3;j++){const b=an+j*PI/12;brilho(ro2,Math.cos(b)*4.3,Math.sin(b)*4.3,.2,.75,j%2?'#ffd27a':'#ff9ad0',esc?.35:.8)}}for(const s of[-1,1])add(rg,cap(.14,7,6,10),M('#c8c0e8',.5),s*1.8,-3.3,-.3,{rz:s*.5});
 S.anim.push((l,t)=>{ro2.rotation.z=t*.16;G.forEach(g=>g.rotation.z=-t*.16)});
 /* tendas listradas */
 for(const[x,z,s,c1]of[[-5.2,-10,1.5,'#ff4a5a'],[-1.6,-14,1.2,'#3f8fe0'],[8,-12,1.5,'#ffb52e'],[-9.5,-13,1.5,'#3fbf7a']]){const g=gr(p,x,0,z);g.scale.setScalar(s);const tx=pin(256,8,(q,w,h)=>{for(let i=0;i<16;i++){q.fillStyle=i%2?'#fff6ea':c1;q.fillRect(i*16,0,16,h)}}),m=M('#fff',.85,0,{map:tx,emissive:'#fff',emissiveMap:tx,emissiveIntensity:esc?.04:.18});add(g,new T.CylinderGeometry(1.7,1.7,2.2,32,1,true),m,0,1.1,0);add(g,new T.ConeGeometry(2.1,1.9,32,1,true),m,0,3.1,0);add(g,bx(.9,.4,.03,.01),M('#ffd23e',.6),.45,4.35,0);add(g,cy(.04,.04,.9,8),me,0,4.3,0)}
 /* varais de lâmpadas */
 const LP=[];for(const[x0,y0,z0,x1,y1,z1]of[[-5,6.2,-5,5,5.9,-5.5],[-5.5,5.1,-3.4,4.6,6.6,-7]]){const c=[];for(let i=0;i<=16;i++){const u=i/16;c.push([mix(x0,x1,u),mix(y0,y1,u)-1.15*4*u*(1-u),mix(z0,z1,u)])}tubo(p,c,.018,M('#1a1430',.8),50,5);c.forEach((q,i)=>{const cc=['#ffd27a','#ff8aa8','#8ad8ff','#a8ff9a'][i%4];add(p,bo(.085,12,10),LUZ(esc?C(cc,'#000',.6):cc),q[0],q[1]-.1,q[2]);LP.push([brilho(p,q[0],q[1]-.1,q[2]+.05,.7,cc,esc?.25:.75),i])})}
 S.anim.push((l,t)=>LP.forEach(([h,i])=>h.scale.setScalar(.62+.18*Math.sin(t*3.2+i*2.1))));
 for(let i=0;i<14;i++){const q=brilho(p,hs(i,41)*22-11,1+hs(i,42)*2.2,-15-hs(i,43)*5,1.6+hs(i,44)*1.6,['#ff9a5a','#ff6fb0','#7ab8ff','#ffe08a'][i%4],esc?.16:.42)}
 /* mesa redonda com toalha */
 const R0=o.R||2.05,mz=gr(p,0,0,o.mz||0),tt=pin(1024,1024,(x,w)=>{const c0=new T.Color(toa),c1='#'+c0.getHexString(),c2='#'+C(toa,esc?'#2a3a80':'#fff',esc?.35:.16).getHexString();x.fillStyle=c1;x.fillRect(0,0,w,w);x.translate(w/2,w/2);for(let i=0;i<16;i+=2){x.fillStyle=c2;x.beginPath();x.moveTo(0,0);x.arc(0,0,w/2,i*PI/8,(i+1)*PI/8);x.fill()}x.strokeStyle=esc?'#4a6aff':'#ffd23e';x.lineWidth=14;x.beginPath();x.arc(0,0,w*.468,0,7);x.stroke();x.fillStyle=esc?'#33479e':'#ffe9a8';for(let i=0;i<16;i++){x.save();x.rotate(i*PI/8+PI/16);x.translate(0,-w*.425);x.beginPath();for(let j=0;j<10;j++){const r=j%2?9:20;x.lineTo(Math.sin(j*PI/5)*r,-Math.cos(j*PI/5)*r)}x.fill();x.restore()}});
 const tampo=gr(mz,0,Y0,0),dt=add(tampo,new T.CircleGeometry(R0,72),M('#fff',.75,0,{map:tt}),0,.001,0,{rx:-PI/2});add(tampo,cy(R0+.02,R0+.02,.1,72),M(C(toa,'#000',.25),.7),0,-.055,0);
 {const n=96,g=grade(n,8,1);for(let i=0;i<=n;i++)for(let j=0;j<=8;j++){const a=i/n*PI*2,v=j/8,r=R0+.02+.1*v+.07*v*Math.sin(a*16);g.p(i,j,Math.sin(a)*r,-.05-v*.98,Math.cos(a)*r)}g.ok();const s=add(tampo,g,M(toa,.85,0,{side:2}));s.frustumCulled=false}
 return{mz,tampo}};
/* o apresentador: cartola, colete e gravata */
const cartolaG=(p,cor='#1d1a2e')=>{const g=gr(p),m=M(cor,.45);add(g,cy(.66,.66,.05,40),m);add(g,cy(.47,.42,.62,40),m,0,.32,0);add(g,cy(.435,.428,.13,40),M('#ff3f5a',.5),0,.1,0);add(g,estG(.09,.02),M('#ffd23e',.3,.4),0,.1,.43);return g};
const magico=(p,o={})=>{const q=heroi(p,{roupa:'#c9283c',calca:'#241c3a',gola:'#fff6df',...o});const h=cartolaG(q.hd);h.position.set(0,.47,-.05);h.rotation.set(-.12,0,-.1);const g=gr(q.tor,0,.8,.3);for(const s of[-1,1])add(g,con(.1,.2,4),M('#ffd23e',.5),s*.1,0,0,{rz:s*PI/2});add(g,bo(.05,12,10),M('#ffd23e',.5));for(let i=0;i<3;i++)add(q.tor,bo(.035,10,8),M('#ffd23e',.3,.5),0,.6-i*.17,.29);q.chapeu=h;return q};
/* o jogo na mesa: copos, bola, subida e descida. tudo vem de FASES */
const jogo=(S,F,o={})=>{const p=o.p||S.s,C5=caminho(F),r=F.r0,h=o.h||.92,B=o.semBola?null:bolaJ(p),K=F.P.map((_,k)=>copo(p,(o.cores||[])[k]||o.cor||'#e8364a',r,h,o.neon)),certo=F.ini,an=anel(p,r*1.35);an.g.rotation.x=-PI/2;an.g.position.y=Y0+.03;an.g.children[0].visible=false;an.g.children[1].material.depthTest=true;const cf=papel(p,46,F.r+.08,0,Y0+.3,0);let Pf=C5.pos(certo,F.r+9);const cg=gr(p,0,0,0);
 return{K,B,C5,Pf,f(t){K.forEach((c,k)=>{const[x,z]=C5.pos(k,t),on=k==certo;let y=0,tl=0;/* abertura */
   if(t<F.d1){const a=on?(o.alto??.95):0;y=a*(1-sm(F.d0,F.d1,t));if(on)y+=.05*Math.sin(t*6)*(1-sm(F.d0-.1,F.d0+.1,t))}
   const im=t>F.d1?Math.exp(-(t-F.d1)*14):0;
   if(t>F.r){const u=t-F.r;if(on){y=1.12*(o.sobe||1)*mola(t,F.r,.45);tl=.35*mola(t,F.r,.5)}else{const v=sm(.42+.1*((k*2)%5),.75+.1*((k*2)%5),u);y=(o.outros??.5)*v;tl=.22*v}}
   c.g.position.set(x,Y0+y,z-(tl?tl*.5:0));c.g.rotation.x=-tl;const[,sg]=C5.lug(k,t);c.g.scale.set(1+.05*im,1-.09*im,1+.05*im);
   if(o.anima)o.anima(c,k,t)});
  if(B){const[x,z]=C5.pos(certo,t),fora=t<F.d1+.02||t>F.r;B.visible=fora;const u=t-F.r,pu=t>F.r?.32*Math.abs(Math.sin(u*6.2))*Math.exp(-u*1.1):.1*Math.abs(Math.sin(t*7))*(1-sm(F.d0,F.d0+.25,t));B.position.set(x,Y0+.24+pu,z);B.rotation.y=t*2.4;B.scale.setScalar(t>F.r?1+.12*Math.sin(Math.min(1,u*3)*PI):1)}
  an.g.position.x=Pf[0];an.g.position.z=Pf[1];an.f(t-F.r-.1);cf(t);cf&&0}}};
const papelEm=(S,F,x,z,n=46)=>papel(S.s,n,F.r+.08,x,Y0+.4,z);
/* gestos do apresentador atrás da mesa */
const gesto=(q,F,t)=>{const g=t,mex=t>F.d1&&t<F.c?1:0,fi=sm(F.r,F.r+.2,t);q.vive(t+.5);q.boc(0,t);q.pal(0);q.cenho(-.2);diz(q,g,t>F.c&&t<F.r?'reta':'sorri');q.malandro(t>F.c&&t<F.r?.8:0);q.ri(.85*fi*(fala(g)?0:1));q.hd.rotation.z=.07*Math.sin(t*3)+.05*mex*Math.sin(t*9);q.hd.rotation.x+=.13*(1-fi);const w=mex*.35;q.braco(0,.5+.25*Math.sin(t*9)*mex+1.7*fi,.95*(1-fi),.75+w*Math.sin(t*11));q.braco(1,.5-.25*Math.sin(t*9)*mex+1.7*fi,.95*(1-fi),.75-w*Math.sin(t*11))};
const olhaBola=(q,J,t)=>{const[x,z]=J.C5.pos(0,t);q.olha(cl(.55*Math.sin(t*4),-1,1),-.55)};
const TT={y:-90,s:190},SB=F=>hud(F.a-(F.n==1?1:0),F.b,'FASE '+F.n,{y:-217,s:84,cor:'#ffffff'});FASES.forEach(SB);
const VISTA=(S,F,K)=>S.cam(K.map(([t,p,a])=>[(t-F.a)/(F.b-F.a),p,a]));

/* FASE 1: três copos iguais, devagar */
{const F=FASES[0];cena(F.a,F.b,S=>{parque(S,'azul');const q=magico(S.s,{x:0,y:.05,z:-2.35,s:1}),J=jogo(S,F,{cor:'#ff3f4f',alto:.58}),n=conta(S.s,0,2.75,.6,.95,F.c,F.ps),c=papelEm(S,F,J.Pf[0],J.Pf[1]),v=nat(S);VISTA(S,F,[[0,[.25,3.25,4.7],[0,1.35,-.35]],[3.8,[-.15,3.4,4.9],[0,1.4,-.35]],[5.35,[0,3.35,4.8],[0,1.4,-.35]],[6.8,[-.45,3.0,4.1],[-.45,1.4,-.35]]]);
 return l=>{const t=l+F.a;v(l+.3);J.f(t);n(t);c(t);gesto(q,F,t);olhaBola(q,J,t)}});
hud(-1,3.5,'OLHO NA BOLINHA!',{...TT,cor:AM});hud(3.65,5.4,'CADÊ ELA?',{...TT,cor:'#ffffff'});hud(5.45,6.75,'AQUI!',{...TT,cor:AM})}

/* FASE 2: rápido e com finta, câmera baixa que anda para o lado */
{const F=FASES[1];cena(F.a,F.b,S=>{parque(S,'roxo');const q=magico(S.s,{x:0,y:.05,z:-2.35}),J=jogo(S,F,{cor:'#2f7df0'}),n=conta(S.s,0,2.75,.6,.95,F.c,F.ps),c=papelEm(S,F,J.Pf[0],J.Pf[1]),v=nat(S);VISTA(S,F,[[6.8,[-1.5,2.7,4.5],[-.1,1.4,-.3]],[10.8,[1.3,2.8,4.6],[.05,1.4,-.3]],[12.2,[.7,2.85,4.6],[.05,1.4,-.3]],[13.1,[.6,2.6,3.9],[.4,1.35,-.3]]]);
 return l=>{const t=l+F.a;v(l);J.f(t);n(t);c(t);gesto(q,F,t);olhaBola(q,J,t)}});
hud(6.9,10.7,'MAIS RÁPIDO!',{...TT,cor:'#ffffff'});hud(10.75,12.2,'QUAL COPO?',{...TT,cor:AM});hud(12.3,13.05,'TAVA AQUI!',{...TT,cor:AM})}

/* FASE 3: quatro copos coloridos que trocam de cor no caminho, visto do alto */
{const F=FASES[2],CO=['#ff3f4f','#2f9df0','#ffc21e','#34c46a'],TC=[15.3,16.55,17.75];cena(F.a,F.b,S=>{parque(S,'verde');const J=jogo(S,F,{cores:CO,anima(c,k,t){let a=k,cc=new T.Color(CO[k]);TC.forEach((h,i)=>{const b=(k+[1,3,2][i]+(i?[1,4][i-1]:0))%4;cc.lerp(new T.Color(CO[b]),sm(h,h+.3,t))});c.m.color.copy(cc)}}),q=magico(S.s,{x:0,y:.05,z:-2.6}),n=conta(S.s,0,2.7,.2,.95,F.c,F.ps),c=papelEm(S,F,J.Pf[0],J.Pf[1]),v=nat(S);VISTA(S,F,[[13.1,[0,4.4,4.6],[0,1.15,-.35]],[16,[.35,5.0,4.35],[0,1.15,-.35]],[18.4,[-.2,4.9,4.4],[0,1.15,-.35]],[19.8,[0,4.8,4.4],[0,1.15,-.35]],[20.7,[.3,4.1,3.8],[.3,1.2,-.5]]]);
 return l=>{const t=l+F.a;v(l);J.f(t);n(t);c(t);gesto(q,F,t);olhaBola(q,J,t)}});
hud(13.2,18.2,'MUDAM DE COR!',{...TT,cor:'#ffffff'});hud(18.25,19.8,'E AGORA?',{...TT,cor:AM});hud(19.9,20.65,'OLHA ELA AÍ!',{...TT,cor:AM})}

/* FASE 4: apaga a luz, só o brilho dos copos */
{const F=FASES[3];cena(F.a,F.b,S=>{parque(S,'neon');const J=jogo(S,F,{cor:'#35e0ff',neon:1,anima(c,k,t){const v=sm(F.r,F.r+.15,t);c.b.emissiveIntensity=.75+.12*Math.sin(t*5)}}),q=magico(S.s,{x:0,y:.05,z:-2.6}),n=conta(S.s,0,2.7,.2,.95,F.c,F.ps),c=papelEm(S,F,J.Pf[0],J.Pf[1]),v=nat(S),lz=new T.PointLight('#ffe9b0',0,9,1.6);lz.position.set(J.Pf[0],Y0+1.6,J.Pf[1]+.6);S.s.add(lz);const lb=new T.PointLight('#8ae8ff',0,7,1.5);lb.position.set(0,Y0+1.6,0);S.s.add(lb);J.B.children[0].material.emissiveIntensity=.75;const s0=S.sol.intensity,h0=S.hemi.intensity;VISTA(S,F,[[20.7,[0,4.5,4.5],[0,1.15,-.35]],[23,[-.5,4.7,4.4],[0,1.15,-.35]],[25.6,[.4,4.8,4.4],[0,1.15,-.35]],[27,[0,4.7,4.4],[0,1.15,-.35]],[27.95,[.3,4.0,3.8],[.35,1.2,-.1]]]);
 return l=>{const t=l+F.a,cl0=1-sm(21.55,22.05,t),fi=sm(F.r,F.r+.25,t),k=Math.max(cl0,.85*fi);v(l);S.sol.intensity=s0*(.25+2.4*k);S.hemi.intensity=h0*(.55+2.2*k);lz.intensity=14*fi;lb.intensity=5;J.f(t);n(t);c(t);gesto(q,F,t);olhaBola(q,J,t)}});
hud(20.85,25.45,'NO ESCURO!',{...TT,cor:'#7feaff'});hud(25.55,27.0,'ESCOLHE UM!',{...TT,cor:AM});hud(27.1,27.9,'ERA ESSE!',{...TT,cor:AM})}

/* FASE 5: o próprio personagem se esconde; cinco copos e a mesa gira */
{const F=FASES[4];cena(F.a,F.b,S=>{const PQ=parque(S,'final',{R:2.25}),J=jogo(S,F,{semBola:1,h:1.42,cores:['#ff3f7a','#ff3f7a','#ff3f7a','#ff3f7a','#ff3f7a'],alto:1.55,sobe:1.12,outros:.42,anima(c,k,t){/* o copo dele dá um pulinho antes de começar, para ninguém perder */if(k==F.ini&&t>31.78&&t<32.08)c.g.position.y+=.2*Math.sin((t-31.78)/.3*PI)}}),q=magico(S.s),n=conta(S.s,0,3.1,.2,.95,F.c,F.ps),c=papelEm(S,F,J.Pf[0],J.Pf[1],64),v=nat(S),E5=.36;q.g.scale.setScalar(E5);const[ix,iz]=F.P[F.ini];
 /* sem corte: a câmera abre com o copo dele sempre à vista */
 VISTA(S,F,[[27.95,[ix-.75,Y0+1.2,iz+2.2],[ix,Y0+.72,iz]],[30.6,[ix-.5,Y0+1.1,iz+1.9],[ix,Y0+.78,iz]],[31.15,[ix-.4,Y0+1.4,iz+2.5],[ix*.9,Y0+.75,iz]],[31.95,[0,4.6,4.9],[0,1.2,-.3]],[33.6,[-.3,5.2,4.75],[0,1.15,-.25]],[36,[.2,5.2,4.8],[0,1.15,-.25]],[37.9,[0,5.0,4.8],[0,1.15,-.25]],[39.1,[J.Pf[0]*.75,3.6,3.7],[J.Pf[0]*.8,1.6,J.Pf[1]]]]);
 return l=>{const t=l+F.a;v(l);J.f(t);PQ.tampo.rotation.y=giro(F,t);n(t);c(t);const[x,z]=J.C5.pos(F.ini,t),fi=t>F.r;q.g.visible=t<F.d1+.02||fi;q.g.position.set(x,Y0,z);q.g.rotation.y=0;q.vive(t+.5);q.boc(0,t);q.pal(0);q.cenho(-.2);
  if(!fi){diz(q,t);const m=sm(29.3,29.6,t)*(1-sm(30.55,30.7,t)),e=sm(30.95,31.1,t),ab=sm(31.2,31.5,t);q.malandro(.8*m);q.olha(.6*m*Math.sin(t*3),.1+.8*ab);q.ri(.6*e*(1-ab)*(fala(t)?0:1));q.hd.rotation.z=.08*Math.sin(t*4);q.braco(0,.3+.3*m,.5*m+.9*e*(1-ab),1.0*m+1.9*e*(1-ab),-.4*e);q.braco(1,.3+.3*m,.5*m+.9*e*(1-ab),1.0*m+1.9*e*(1-ab),-.4*e);q.g.scale.set(E5,E5*(1-.12*ab),E5)}
  else{const u=t-F.r;q.ri(fala(t)?0:.9);diz(q,t,'aberta');q.g.scale.setScalar(E5*(1+.12*mola(t,F.r,.4)));q.g.position.y=Y0+.14*Math.abs(Math.sin(u*6));q.braco(0,2.4+.3*Math.sin(t*14),0,.3);q.braco(1,2.4-.3*Math.sin(t*14),0,.3);q.hd.rotation.z=.1*Math.sin(t*9)}}});
hud(28.05,29.3,'FASE FINAL',{...TT,cor:'#ff6a5a'});hud(30.6,31.75,'SOU EU!',{...TT,cor:AM});hud(31.85,36.1,'OLHO EM MIM!',{...TT,cor:'#ffffff'});hud(36.15,37.9,'ONDE EU TÔ?',{...TT,cor:AM});hud(38.0,39.05,'TÔ AQUI!',{...TT,cor:AM})}

/* final: cada copo sobe e mostra um número de fase */
cena(39.1,41.5,S=>{parque(S,'azul');const CO=['#34c46a','#22a8e6','#ffc21e','#ff7a2e','#ff3f4f'],X=[[-1.1,-.75],[0,-.75],[1.1,-.75],[-.62,.75],[.62,.75]],K=X.map(([x,z],i)=>{const c=copo(S.s,CO[i]),n=letraN(S.s,String(i+1),CO[i]);n.scale.setScalar(.62);n.position.set(x,Y0+.4,z);c.g.position.set(x,Y0,z);return{c,n,x,z}}),q=magico(S.s,{x:0,y:.05,z:-2.35}),v=nat(S);S.cam([[0,[.3,3.9,4.7],[0,1.35,-.4]],[1,[-.2,4.0,4.4],[0,1.4,-.4]]]);
 return l=>{const t=l+39.1;v(l);K.forEach(({c,n,x,z},i)=>{const a=.12+i*.17,m=mola(l,a,.4);const fo=sm(a,a+.55,l);c.g.position.set(x*(1+.5*fo),Y0+4.6*fo*fo+.3*fo,z-.8*fo);c.g.rotation.set(-2.2*fo,0,-x*fo);c.g.visible=fo<1;n.visible=l>a;n.rotation.z=.07*Math.sin(t*5+i);n.position.y=Y0+.42+.1*Math.max(0,Math.sin(t*6-i*1.2));n.scale.setScalar(.74*Math.min(1.15,.5+.5*m))});q.vive(t);q.boc(0,t);q.pal(0);q.cenho(-.2);diz(q,t);q.olha(0,-.4);q.hd.rotation.z=.07*Math.sin(t*4);q.braco(0,.9,.9+.2*Math.sin(t*7),1.1);q.braco(1,.9,.9-.2*Math.sin(t*7),1.1)}});
hud(39.2,40.6,'QUAL FASE?',{...TT,cor:'#ffffff'});hud(40.65,41.45,'COMENTA O NÚMERO!',{...TT,cor:AM});

/* gancho: tira a cartola e tem um pinguim na cabeça */
cena(41.5,44.9,S=>{parque(S,'roxo');const q=magico(S.s,{x:0,y:0,z:0}),v=nat(S),pg=pinguim(q.hd,3,.42),pb=pinguim(S.s,7,.62),pc=pinguim(S.s,0,.62);pg.g.position.set(0,.5,-.02);
 S.cam([[0,[-.12,2.75,2.9],[.02,2.6,0]],[.4,[.08,2.85,2.7],[0,2.68,0]],[.72,[.05,2.85,2.6],[0,2.68,0]],[1,[-.05,2.75,2.45],[0,2.62,0]]],{rola:t=>treme(t,.75,.035)});
 return l=>{const t=l+41.5;v(l);const k=mola(l,.75,.5),ah=sm(2.4,2.5,l);q.vive(t);q.boc(0,t);q.pal(0);q.cenho(-.15);diz(q,t);q.malandro(.8*(1-sm(.6,.8,l)));q.olha(.2*Math.sin(t*3),.75*sm(.95,1.15,l)*(1-sm(1.7,1.9,l)));q.ri(.9*sm(3.05,3.15,l));q.hd.rotation.z=.05*Math.sin(t*3.5);
  const vo=sm(.7,1.35,l);q.chapeu.position.set(.5*vo,.47+3.6*vo,-.05);q.chapeu.rotation.set(-.12-1.5*vo,0,-.1-5*vo);q.chapeu.visible=vo<1;
  pg.g.visible=l>.72;pg.g.scale.setScalar(.42*Math.max(.02,mola(l,.75,.4)));pg.pose(t,.55,.7);
  for(const[p,s,a]of[[pb,-1,1.25],[pc,1,1.45]]){const e=mola(l,a,.5);p.g.visible=l>a;p.g.position.set(s*.86,.35+.95*e,.25);p.g.rotation.y=-s*.35;p.pose(t+a,.8,.6)}
  q.braco(1,.25,.1,.2);q.bra[0].o.scale.setScalar(1);const m=sm(.45,.7,l);q.braco(0,.25+2.2*m,.15,.35)}});
hud(41.6,42.4,'NO PRÓXIMO...',{...TT,cor:'#ffffff'});hud(42.5,43.85,'CONTA OS PINGUINS!',{...TT,cor:AM});hud(43.95,44.85,'AH, TÁ!',{...TT,cor:AM});
