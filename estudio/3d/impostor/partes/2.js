/* ===== DESAFIO 3: acha o diferente ===== */
const CAM=['#2fb457','#2f7df0','#ffc21e','#8f4fe0','#f0323c'];/* cor da camisa em cada fase */
const anel=(p,r=.6)=>{const g=gr(p),m=LUZ('#ffe23a',{toneMapped:false,depthTest:false,transparent:true}),k=LUZ(INK,{toneMapped:false,depthTest:false,transparent:true});const b=add(g,ro(r,r*.13,PI*2,56),k),a=add(g,ro(r,r*.08,PI*2,56),m);b.renderOrder=30;a.renderOrder=31;return{g,f(t){const v=mola(t,0,.4);g.visible=t>0;g.scale.setScalar(v*(1+.07*Math.sin(t*10))+.001)}}};
const conta=(p,x,y,z,s,A,passo)=>{const N=['3','2','1'].map((c,i)=>{const o=letraN(p,c,['#ff4a4a','#ffc42e','#ffffff'][i]);o.position.set(x,y,z);o.traverse(q=>q.renderOrder=25);return o});return t=>N.forEach((o,i)=>{const a=A+i*passo,k=mola(t,a,.35)*(t<a+passo-.04?1:0);pop(o,s*k);o.rotation.z=.08*Math.sin(t*9)})};
const orelhudo=(p,o)=>{const q=heroi(p,o),m=M('#8a5230',.85),m2=M('#c98a5a',.85);for(const s of[-1,1]){const e=gr(q.hd,s*.4,.42,.1);e.rotation.set(.1,0,-s*2.25);add(e,folhaG(.2,.62,.07,.7),m);add(e,folhaG(.12,.46,.04,.7),m2,0,.05,.05)}add(q.hd,bo(.1,20,14),M('#17100e',.2),0,-.02,.6,{s:[1.1,.8,.7]});return q};
const caes=(p,F,o={})=>{const L=[],ma=[M(o.a||'#ff7a3c',.7),M(o.b||'#ffc42e',.7)],DY=.8,DZ=.66;let n=0;F.forEach((m,r)=>{r--;add(p,bx(9,1.0,.9,.08),ma[(r+2)%2],0,r*DY-.5,-r*DZ);for(let i=0;i<m;i++){const x=(i-(m-1)/2)*.98;L.push({x,r,y:r*DY,z:-r*DZ,n,d:(o.pula||[]).includes(n)?null:caoM(p,n*3+1,{x,y:r*DY,z:-r*DZ,s:1.05,ry:-x*.07})});n++}});return L};
const viveC=(L,t)=>L.forEach(o=>{if(!o.d)return;const f=o.n*.73;o.d.vive(t+o.n*.21);o.d.boc(0,t);o.d.g.position.y=o.y+.05*Math.max(0,Math.sin(t*5+f));o.d.cab.rotation.set(0,.12*Math.sin(t*1.3+f),Math.sin(t*2.2+f)*.09)});

/* FASE 1: o menino de orelha no meio dos cachorros */
const c1=S=>{semente(11);S.est('#3a6fe0',{cor2:'#152a7a',raio:5,foco:[0,1.8,0],si:3,hi:1,po:0,d:[20,60,60],chao:0});raios(S,'#9fc4ff',.13,-6,3);const L=caes(S.s,[3,4,3,4],{pula:[5]}),q=orelhudo(S.s,{roupa:CAM[0]}),o=L.find(e=>e.n==5);q.g.position.set(o.x+.05,o.y-1.02,o.z+.12);return{L,q,o}};
cena(0,3.55,S=>{const{L,q,o}=c1(S),v=nat(S);S.cam([[0,[0,1.75,3.75],[0,1.5,-.4]],[1,[-.02,1.78,3.35],[0,1.52,-.4]]],{rola:t=>.01*Math.sin(t*2)});
 return t=>{v(t);viveC(L,t);const y=.05*Math.max(0,Math.sin(t*5));q.vive(t+.5);q.boc(0,t);q.pal(0);q.boca('reta');q.cenho(-.2);q.olha(.9*Math.sin(t*2.6),0);q.hd.rotation.z=.08*Math.sin(t*2.2);q.hd.rotation.y=.25*Math.sin(t*2.6);q.g.position.y=o.y-1.02+y}});
hud(-1,3.4,'ACHA O IMPOSTOR!',{y:-90,s:190,cor:AM});
cena(3.55,7.2,S=>{const{L,q,o}=c1(S),v=nat(S),X=o.x+.05,Y=o.y+1.5;S.cam([[0,[X+.1,Y+.05,2.75],[X,Y-.12,0]],[1,[X-.05,Y+.05,2.35],[X,Y-.1,0]]],{rola:t=>treme(t,.02,.03)+treme(t,1.5,.03)});
 return t=>{v(t);viveC(L,t);const g=t+3.55,ri=sm(5.0,5.3,g);q.vive(t+.5);q.boc(0,t);q.pal(0);q.cenho(-.3);q.susto(.5*(1-sm(.1,.4,t)));q.malandro(0);const au=(g>3.68&&g<4.05)||(g>4.38&&g<4.72);q.boca(au?'aberta':g<5?'reta':'aberta');q.ri(ri);q.olha(g>4.1&&g<4.38?.9:0,0);q.hd.rotation.x+=au?-.12:0;q.hd.rotation.z=.07*Math.sin(t*(ri?12:3));q.braco(0,.6*(1-ri)+2.2*ri+.3*ri*Math.sin(t*15),.3,1.5*(1-ri));q.braco(1,.6*(1-ri)+2.2*ri-.3*ri*Math.sin(t*15),.3,1.5*(1-ri))}});
hud(5.7,7.15,'FÁCIL!',{y:-90,s:190,cor:'#ffffff'});

/* FASE 2: todo mundo rindo, menos um */
cartao(7.2,8.4,2,'#ff9a2a','#b03a10',{r:CAM[1]});hud(7.3,8.35,'FASE 2',{y:-90,s:190,cor:AM});
cena(8.4,15,S=>{semente(22);S.est('#22b8d6',{cor2:'#0b5f9c',raio:6});raios(S,'#e0fbff',.13,-7,3);const F=turma(S.s),K=6,v=nat(S),a=anel(S.s,.56),e=F[K],n=conta(S.s,0,4.75,.8,.9,2.95,.77);a.g.position.set(e.x-.05,e.y+2.5,e.z+.6);
 S.cam([[0,[.1,3.0,4.9],[0,2.98,0]],[.78,[-.05,2.98,4.7],[0,2.98,0]],[.86,[.55,3.2,3.9],[.85,3.15,0]],[1,[.6,3.2,3.7],[.9,3.15,0]]]);
 return t=>{v(t);n(t);const ac=t>5.3;F.forEach(({q,x,y,n,s})=>{const k=n==K;q.vive(t+n*.3);q.boc(0,t);q.pal(0);q.cenho(k?.25:-.2);q.boca(k?'reta':'aberta');q.ri(k?0:.9);q.susto(k&&ac?.6*Math.exp(-(t-5.3)*2):0);q.olha(k&&ac?-.6*Math.sin(t*5):0,0);q.hd.rotation.z=k?0:.1*Math.sin(t*8+s);q.hd.rotation.x+=k?0:.06*Math.sin(t*11+s);q.g.position.y=y+(k?0:.05*Math.abs(Math.sin(t*8+s)))});a.f(t-5.25)}});
hud(8.55,9.7,'TODOS RINDO...',{y:-90,s:190,cor:'#ffffff'});hud(9.75,11.3,'MENOS UM!',{y:-90,s:190,cor:AM});hud(13.7,14.9,'ACHOU?',{y:-90,s:190,cor:AM});

/* FASE 3: qual cachorro está sem coleira? */
cartao(15,16.35,3,'#ff2f86','#7a0a4a',{r:CAM[2]});hud(15.1,16.3,'FASE 3',{y:-90,s:190,cor:AM});
cena(16.35,24.2,S=>{semente(33);S.est('#1fae5c',{cor2:'#06401f',raio:5,foco:[0,1.8,0],si:3,hi:1,po:0,d:[20,60,60],chao:0});raios(S,'#c8ffd8',.12,-6,3);const L=caes(S.s,[4,5,4,5,4],{a:'#2f7df0',b:'#ff5f8a'}),e=L[5];e.d.g.traverse(o=>{if(o.geometry?.parameters?.radius===.225)o.visible=false});const v=nat(S),a=anel(S.s,.5),n=conta(S.s,0,4.2,.2,.85,2.65,1);a.g.position.set(e.x,e.y+.95,e.z+.7);
 S.cam([[0,[0,2.0,4.75],[0,1.95,-.6]],[.7,[0,2.0,4.6],[0,1.95,-.6]],[.8,[e.x*.6,e.y+1.3,3.1],[e.x*.75,e.y+1.05,-.6]],[1,[e.x*.6,e.y+1.3,2.8],[e.x*.75,e.y+1.05,-.6]]]);
 return t=>{v(t);n(t);viveC(L,t);const g=t-5.7;if(g>0)e.d.g.position.y=e.y+.2*Math.abs(Math.sin(g*7));a.f(g)}});
hud(16.5,18.9,'SEM COLEIRA?',{y:-90,s:190,cor:'#ffffff'});hud(22.1,24.1,'OLHA ELE ALI!',{y:-90,s:190,cor:AM});

/* FASE 4: o 6 no meio dos 9 */
cartao(24.2,27.05,4,'#12a99a','#06403c',{r:CAM[3]});hud(24.3,25.8,'FASE 4',{y:-90,s:190,cor:AM});hud(25.9,27.0,'COMPLICOU!',{y:-90,s:190,cor:'#ffffff'});
cena(27.05,37.4,S=>{const v=plano(S,'#5a2fd0'),NC=10,NL=10,c6=[2,6],W0=1000,H0=930,tx=pin(W0,H0,x=>{x.font='94px Archivo';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';for(let j=0;j<NL;j++)for(let i=0;i<NC;i++){const X=(i+.5)*W0/NC,Y=(j+.5)*H0/NL+6,c=i==c6[0]&&j==c6[1]?'6':'9';x.lineWidth=13;x.strokeStyle='#1c0a55';x.strokeText(c,X,Y);x.fillStyle='#ffffff';x.fillText(c,X,Y)}}),[cx,cy0]=PX(540,865);
 add(S.s,new T.PlaneGeometry(W0*U,H0*U),LUZ('#fff',{map:tx,transparent:true,toneMapped:false}),cx,cy0,0);const X=40+(c6[0]+.5)*W0/NC,Y=400+(c6[1]+.5)*H0/NL,[ax,ay]=PX(X,Y),a=anel(S.s,.5);a.g.position.set(ax,ay,.5);const n=conta(S.s,0,PX(540,290)[1],.6,1.15,5.95,1),q=heroi(S.s,{roupa:CAM[3]});
 return t=>{v(t);n(t);a.f(t-8.95);const e=mola(t,4.3,.5)*(1-sm(8.7,8.95,t));q.g.scale.setScalar(1.35);q.g.position.set(-2.3,-9.6+2.0*e,1);q.g.visible=e>.01;q.vive(t);q.boc(0,t);q.pal(0);diz(q,t+27.05);q.malandro(.8);q.olha(.3,.8);q.hd.rotation.z=.1*Math.sin(t*3)}});
hud(27.3,32.6,'ACHA O 6!',{y:-90,s:190,cor:AM});hud(36.1,37.3,'TAVA AQUI!',{y:-90,s:190,cor:AM});

/* FASE 5: a cor da camisa */
cena(37.4,44,S=>{semente(55);S.est('#ffb02e',{cor2:'#d8501a'});raios(S,'#fff6d0',.18);const q=heroi(S.s,{roupa:'#2b3242'}),v=nat(S),pl=gr(S.s,0,1.2,.75);add(pl,bx(2.6,1.32,.16,.12),M('#1b2233',.5),0,0,0);const B=[CAM[1],CAM[0],CAM[2],CAM[4]].map((c,i)=>add(pl,bo(.125,28,20),M(c,.35),-.51+i*.34,.45,.12,{s:[1,1,.5]}));
 S.cam([[0,[.03,2.25,2.9],[0,2.12,0]],[1,[-.03,2.25,2.6],[0,2.1,0]]]);
 return t=>{v(t);const g=t+37.4,k=mola(t,.0,.4);q.vive(t+.5);q.boc(0,t);q.pal(0);diz(q,g);q.cenho(-.1);q.malandro(.7*sm(41.6,42,g));q.olha(g>41.7?.5*Math.sin(t*4):0,g>41.7?-.7:0);q.hd.rotation.z=.06*Math.sin(t*3.2);pl.position.y=1.38-1.6*(1-k);q.braco(0,.2,.2,.2);q.braco(1,.2,.2,.2);B.forEach((b,i)=>{const w=mola(t,2.7+i*.15,.4);b.scale.set(w*(1+.12*Math.max(0,Math.sin(t*6-i*1.5)))+.001,w*(1+.12*Math.max(0,Math.sin(t*6-i*1.5)))+.001,.5*w+.001)})}});
hud(37.5,38.7,'FASE 5',{y:-90,s:190,cor:AM});hud(38.75,43.95,'SEM VOLTAR!',{y:-90,s:190,cor:'#ffffff'});
cena(44,46.6,S=>{semente(56);S.est('#ff2f86',{cor2:'#7a0a4a'});raios(S,'#ffd0ec',.15);const q=heroi(S.s,{roupa:CAM[0]}),v=nat(S);S.cam([[0,[0,2.1,3.3],[0,1.98,0]],[1,[.05,2.12,2.8],[0,2.0,0]]],{rola:t=>.04*Math.sin(t*5)+treme(t,.05,.05)});
 return t=>{v(t);const g=t+44;q.vive(t+.5);q.boc(0,t);q.pal(0);q.cenho(-.3);q.ri(1-sm(.9,1.05,t)+sm(2.1,2.3,t));if(fala(g)&&t>.95)diz(q,g);else q.boca('aberta');q.hd.rotation.z=.1*Math.sin(t*10);q.g.position.y=.1*Math.abs(Math.sin(t*9));q.braco(0,1.0,.9,2.0+.2*Math.sin(t*12),-.6);q.braco(1,1.0,.9,2.0-.2*Math.sin(t*12),-.6)}});
hud(45.0,46.55,'ERA VERDE!',{y:-90,s:190,cor:'#7dff8a'});
cena(46.6,49.2,S=>{semente(57);S.est('#1a2a7a',{cor2:'#070d33',raio:6});raios(S,'#9fb4ff',.12);const v=nat(S),Q=CAM.map((c,i)=>{const p=[[-1.02,1.95,-.6],[0,1.95,-.6],[1.02,1.95,-.6],[-.62,0,0],[.62,0,0]][i],q=heroi(S.s,{roupa:c,x:p[0],y:p[1],z:p[2]});const n=letraN(S.s,String(i+1),'#ffffff');n.position.set(p[0],p[1]+1.42,p[2]+.55);pop(n,.32);return{q,n,p,i}});
 S.cam([[0,[0,2.75,6.5],[0,2.6,0]],[1,[0,2.72,6.0],[0,2.6,0]]]);
 return t=>{v(t);Q.forEach(({q,n,p,i})=>{const w=mola(t,.05+i*.2,.35);q.g.scale.setScalar(.92*w+.001);pop(n,.32*w);q.vive(t+i*.7);q.boc(0,t);q.pal(0);q.cenho(-.2);q.ri(.7);q.boca('aberta');q.hd.rotation.z=.09*Math.sin(t*7+i);q.g.position.y=p[1]+.05*Math.abs(Math.sin(t*7+i));n.position.y=p[1]+1.42*.92+.05*Math.abs(Math.sin(t*7+i))})}});
hud(46.75,49.1,'MUDOU EM TODAS!',{y:-90,s:190,cor:AM});

/* comenta, marca, segue */
cena(49.2,54,S=>{semente(61);S.est('#3a55f0',{cor2:'#131a78',raio:6});raios(S,'#dfe6ff',.13);const P5=[[-1.15,2.85],[0,2.85],[1.15,2.85],[-.6,1.6],[.6,1.6]],B=LU.map((c,i)=>{const g=gr(S.s,P5[i][0],P5[i][1],.2);add(g,bx(1.05,1.1,.45,.18),M(c,.4),0,0,0);const n=letraN(g,String(i+1),'#ffffff');n.position.set(0,0,.3);n.scale.setScalar(.72);return g}),q=heroi(S.s,{roupa:CAM[4]}),v=nat(S);S.cam([[0,[.05,2.55,6.1],[0,2.4,0]],[1,[0,2.52,5.6],[0,2.4,0]]]);
 return t=>{v(t);B.forEach((g,i)=>{const w=mola(t,.05+i*.1,.4),p3=t>2.7&&i==2?1:0;g.scale.setScalar(w*(1+.1*Math.max(0,Math.sin(t*5-i*1.25))*(1-p3)+.22*p3*(1+.3*Math.sin(t*12)))+.001);g.rotation.z=.04*Math.sin(t*3+i);g.position.z=.2+.3*p3});q.g.scale.setScalar(.95);q.g.position.set(0,1.5+.07*Math.abs(Math.sin(t*7)),-.7);q.vive(t+.5);q.boc(0,t);q.pal(0);q.cenho(-.2);diz(q,t+49.2);q.olha(0,-.4);q.braco(0,2.3+.2*Math.sin(t*9),0,.3);q.braco(1,2.3-.2*Math.sin(t*9),0,.3)}});
hud(49.35,50.8,'QUAL FASE?',{y:-90,s:190,cor:'#ffffff'});hud(50.85,51.75,'COMENTA O NÚMERO!',{y:-90,s:190,cor:AM});hud(51.85,53.9,'MARCA O AMIGO!',{y:-90,s:190,cor:'#ffffff'});
cena(54,57.1,S=>{semente(101);S.est('#ff7a3c',{cor2:'#a03010'});raios(S);const q=heroi(S.s,{roupa:CAM[4]}),v=nat(S);S.cam([[0,[-.12,2.42,2.1],[.02,2.35,0]],[.75,[.05,2.42,1.75],[.02,2.35,0]],[1,[.12,2.42,1.95],[.03,2.36,0]]],{rola:t=>.05-.03*t+treme(t,2.3,.03)});
 return t=>{v(t);const g=t+54,ah=sm(2.2,2.35,t);q.vive(t+.5);q.boc(0,t);q.pal(0);q.cenho(.2*(1-ah));q.malandro(.8*(1-ah));diz(q,g);q.ri(.8*sm(2.55,2.65,t));q.olha(.05*Math.sin(t*5),.6*ah*(1-sm(2.5,2.6,t)));q.hd.rotation.x+=.04*Math.sin(t*9);q.hd.rotation.z=-.08+.05*Math.sin(t*3.5)}});
hud(54.1,54.9,'ME SEGUE',{y:-90,s:190,cor:'#ffffff'});hud(54.95,56.2,'DESAFIO 4 VEM AÍ',{y:-90,s:190,cor:AM});hud(56.3,57.05,'AH, TÁ!',{y:-90,s:190,cor:AM});
