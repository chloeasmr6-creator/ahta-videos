/* ===== DESAFIO 5: quantos pinguins tem no iglu? ===== */
const conta=(p,x,y,z,s,A,passo)=>{const N=['3','2','1'].map((c,i)=>{const o=letraN(p,c,['#ff4a4a','#ffc42e','#ffffff'][i]);o.position.set(x,y,z);o.traverse(q=>q.renderOrder=25);return o});return t=>N.forEach((o,i)=>{const a=A+i*passo,k=mola(t,a,.35)*(t<a+passo-.04?1:0);pop(o,s*k);o.rotation.z=.08*Math.sin(t*9)})};
const NEVE=()=>M('#f4faff',.85,0,{emissive:'#a8c8ff',emissiveIntensity:.07});
/* roupinhas: [corpo, gorro, cachecol, extra] */
const RP=[['#26355c','#ff4a3c','','' ],['#1d4a5e','','#ffc42e','oculos'],['#4a2f66','#3fcf6a','#ff5f9e',''],['#26355c','','#ff7a2a','laco'],['#1d4a5e','#ff9a2a','','bigode'],['#33404f','','#3fd0e6','cartola'],['#4a2f66','#ffe04a','','oculos'],['#26355c','#ff5fae','#8dff7a',''],['#33404f','','#ff4a3c','topete'],['#1d4a5e','#b07bff','#ffffff','']];
const pinguim=(p,i,s=.5)=>{const[co,go,ca,ex]=RP[i],g=gr(p),c=gr(g);g.scale.setScalar(s);const mc=macio(co,.5,{},.7,'#9fd0ff'),mb=M('#fbfdff',.7),la=M('#ff9a22',.45);
 add(c,superb(.5,.78,.44,.86),mc,0,.86,0);add(c,superb(.4,.6,.3,.9),mb,0,.72,.19);
 for(const k of[-1,1])add(c,bo(.23,22,18),mb,k*.16,1.26,.27,{s:[1,1.1,.62]});
 const ol=[-1,1].map(k=>{const e=gr(c,k*.17,1.29,.4);add(e,bo(.085,16,14),M('#14101a',.12),0,0,0,{s:[1,1.2,.5]});add(e,bo(.028,8,8),LUZ('#fff'),.02,.045,.04);return e});
 add(c,con(.115,.27,20),la,0,1.1,.52,{rx:PI/2,s:[1.25,1,.8]});
 const as=[-1,1].map(k=>{const q=gr(c,k*.46,1.02,0);add(q,superb(.09,.36,.2,.9),mc,k*.05,-.28,0);return q}),pe=[-1,1].map(k=>add(g,superb(.17,.07,.25,.85),la,k*.2,.07,.12));
 if(go){const m=M(go,.95);add(c,new T.SphereGeometry(.45,26,14,0,PI*2,0,PI*.5),m,0,1.36,0,{s:[1,.95,.95]});add(c,ro(.42,.075,PI*2,30),M(C(go,'#fff',.55),.95),0,1.38,0,{rx:PI/2,s:[1,.95,1]});add(c,bo(.13,16,12),M('#fff',.95),0,1.83,0)}
 if(ca){const m=M(ca,.95);add(c,ro(.43,.095,PI*2,30),m,0,.93,.02,{rx:PI/2,s:[1.02,.92,1.1]});add(c,bx(.17,.42,.09,.04),m,.2,.72,.45,{rx:-.1,rz:.12})}
 if(ex=='oculos'){const m=M('#ff3f7a',.35);for(const k of[-1,1])add(c,ro(.145,.028,PI*2,24),m,k*.17,1.29,.45);add(c,cap(.02,.05,6,8),m,0,1.3,.47,{rz:PI/2})}
 if(ex=='laco'){const m=M('#ff4f9a',.6);for(const k of[-1,1])add(c,bo(.13,14,12),m,.24+k*.12,1.6,.12,{s:[1,.75,.6],rz:k*.4});add(c,bo(.06,10,8),m,.24,1.6,.17)}
 if(ex=='bigode'){const m=M('#5a3018',.8);for(const k of[-1,1])add(c,cap(.045,.17,8,12),m,k*.13,1.0,.47,{rz:k*1.25})}
 if(ex=='cartola'){const m=M('#17171f',.5);add(c,cy(.44,.44,.05,30),m,0,1.6,0);add(c,cy(.28,.27,.42,30),m,0,1.82,0);add(c,cy(.29,.29,.09,30),M('#ff4a3c',.6),0,1.68,0)}
 if(ex=='topete')for(let k=0;k<4;k++)add(c,cap(.045,.22,6,10),M('#ffd23e',.7),(k-1.5)*.09,1.72,.05,{rz:-(k-1.5)*.35});
 return{g,c,i,s,pose(t,v=1,fe=0){const f=t*13+i*1.3;c.rotation.z=.16*Math.sin(f)*v;c.position.y=.05*Math.abs(Math.sin(f))*v;pe.forEach((o,k)=>{const h=Math.max(0,Math.sin(f+k*PI));o.position.set((k?.2:-.2),.07+.12*h*v,.12+.13*Math.cos(f+k*PI)*v)});as.forEach((o,k)=>{o.rotation.z=(k?1:-1)*(.35+.25*Math.sin(f*.5+k)*v+fe*(1.5+.45*Math.sin(t*15)));});const pk=((t+i*.37)%2.7)<.12?.1:1;ol.forEach(o=>o.scale.y=pk)}}};
/* o personagem do canal vestido de pinguim */
const euPin=(p,s=.36)=>{const q=heroi(p,{roupa:'#26355c',calca:'#26355c',tenis:'#ff9a22',manga:1}),mc=macio('#26355c',.5,{},.7,'#9fd0ff'),mb=M('#fbfdff',.7);q.g.scale.setScalar(s);
 add(q.tor,superb(.5,.6,.4,.9),mc,0,.36,-.02);add(q.tor,superb(.4,.5,.24,.9),mb,0,.34,.24);
 const h=gr(q.hd);{const g=new T.SphereGeometry(.76,44,32,0,PI*2,0,PI*.56);g.rotateX(-PI/2);const m=macio('#26355c',.5,{side:2},.7,'#9fd0ff');add(h,g,m,0,.1,-.02);add(h,ro(.735,.05,PI*2,50),mb,0,.1,.12)}
 for(const k of[-1,1]){const e=gr(h,k*.2,.83,.3);add(e,bo(.12,16,14),M('#fff',.3));add(e,bo(.065,14,12),M('#14101a',.15),0,.01,.09)}add(h,con(.12,.3,20),M('#ff9a22',.45),0,.74,.52,{rx:PI/2,s:[1.3,1,.7]});
 for(const b of q.bra){add(b.c,superb(.17,.32,.12,.9),mc,0,-.22,0);b.m.children.forEach(c=>c.visible=false)}
 return{...q,q,s,pose(t,v=1,fe=0){const f=t*13;q.vive(t);q.boc(0,t);q.pal(0);q.quad.rotation.z=.12*Math.sin(f)*v;q.quad.position.y=.98+.06*Math.abs(Math.sin(f))*v;q.per.forEach((o,k)=>o.o.rotation.x=.5*Math.sin(f+k*PI)*v);q.braco(0,.55+.2*Math.sin(f)*v+fe*(1.5+.4*Math.sin(t*15)),0,.1);q.braco(1,.55-.2*Math.sin(f)*v+fe*(1.5+.4*Math.sin(t*15)),0,.1)}}};
/* iglu: casca de blocos com túnel; o buraco preto esconde quem passa por ele */
const ZP=1.95,BY=1.72,igluT=()=>pin(1024,512,(x,w,h)=>{x.fillStyle='#e9f5ff';x.fillRect(0,0,w,h);for(let j=0;j<7;j++)for(let i=0;i<14;i++){const W=w/14,X=(i+(j%2)*.5)*W,Y=j*h/7;x.fillStyle=['#f6fbff','#dcedfb','#eaf5ff','#d3e7f8'][(i*3+j*5)%4];x.beginPath();x.roundRect(X+4,Y+4,W-8,h/7-8,14);x.fill();if(X+W>w){x.beginPath();x.roundRect(X-w+4,Y+4,W-8,h/7-8,14);x.fill()}}x.strokeStyle='#8fb7dc';x.lineWidth=7;for(let j=0;j<=7;j++){x.beginPath();x.moveTo(0,j*h/7);x.lineTo(w,j*h/7);x.stroke();for(let i=0;i<=14;i++){const X=(i+(j%2)*.5)*w/14;x.beginPath();x.moveTo(X,j*h/7);x.lineTo(X,(j+1)*h/7);x.stroke()}}});
const iglu=(p,o={})=>{const g=gr(p),m=M('#fff',.75,0,{map:igluT(),side:2}),n=M('#dff0ff',.7,0,{side:2}),pr=LUZ('#0a1030',{side:2});add(g,new T.SphereGeometry(1.62,56,28,0,PI*2,0,PI/2),m);
 {const c=new T.CylinderGeometry(.74,.74,1.2,40,1,true,-PI/2,PI);c.rotateX(-PI/2);const q=add(g,c,n,0,.5,1.4);add(g,bx(.1,.5,1.2,.03),n,-.74,.25,1.4);add(g,bx(.1,.5,1.2,.03),n,.74,.25,1.4)}
 const bl=M('#cfe6fa',.7);for(let i=0;i<9;i++){const a=PI*(i+.5)/9;add(g,bx(.3,.24,.3,.06),bl,Math.cos(a)*.79,.5+Math.sin(a)*.79,2.02,{rz:a-PI/2})}for(const k of[-1,1])add(g,bx(.26,.5,.3,.06),bl,k*.8,.25,2.02);
 const f=[];for(let i=0;i<=24;i++){const a=PI*i/24;f.push([Math.cos(a)*.72,.5+Math.sin(a)*.72])}f.push([-.72,0],[.72,0]);const dg=new T.ShapeGeometry(new T.Shape(f.map(a=>new T.Vector2(...a))));add(g,dg,pr,0,0,ZP);
 if(o.cima){add(g,cy(.52,.6,.42,36,1),M('#cfe6fa',.7),0,1.62,0);const r=add(g,ro(.5,.1,PI*2,36),M(o.cima,.5),0,1.83,0,{rx:PI/2});const d=add(g,new T.CircleGeometry(.44,32),pr,0,1.835,0);d.rotation.x=-PI/2}
 /* luzinhas de festa na borda */
 const L=[];for(let i=0;i<=16;i++){const a=PI*i/16,c=['#ff4a4a','#ffd23e','#4be08a','#4ab8ff','#ff6fc0'][i%5],b=add(g,bo(.065,10,8),LUZ(c),Math.cos(a)*1.25,.12+Math.sin(a)*1.2,1.08+.0*i);b.position.setLength(1.7);b.position.z=Math.max(b.position.z,.6);L.push([brilho(g,b.position.x,b.position.y,b.position.z+.05,.5,c,.7),i])}
 return{g,luz(t){L.forEach(([h,i])=>h.scale.setScalar(.38+.2*Math.sin(t*4+i*1.9)))}}};
const pinheiro=(p,x,z,s)=>{const g=gr(p,x,0,z);g.scale.setScalar(s);add(g,cy(.14,.2,.8,10),M('#5a3a26',.9),0,.4,0);for(let i=0;i<3;i++){add(g,con(1.05-.24*i,1.25,12),M('#1f6b5a',.85),0,1.2+i*.72,0);add(g,con(.8-.2*i,.62,12),NEVE(),0,1.58+i*.72,0)}return g};
const aurora=(S,c1,c2,op=.75)=>{const tx=pin(64,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.35,c2);g.addColorStop(.78,c1);g.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=g;x.fillRect(0,0,w,h)}),L=[0,1,2].map(k=>{const g=grade(60,1);const m=add(S.s,g,new T.MeshBasicMaterial({map:tx,transparent:true,opacity:op*(1-.22*k),blending:T.AdditiveBlending,depthWrite:false,side:2,fog:false}));const uv=new Float32Array(61*2*2);for(let i=0;i<=60;i++)for(let j=0;j<2;j++)uv.set([i/60,j],(i*2+j)*2);g.setAttribute('uv',new T.BufferAttribute(uv,2));m.frustumCulled=false;m.castShadow=m.receiveShadow=false;return g});
 S.anim.push((l,t)=>L.forEach((g,k)=>{for(let i=0;i<=60;i++){const u=i/60,x=(u-.5)*70,z=-34-k*5+3.5*Math.sin(u*9+t*.5+k*2)+1.6*Math.sin(u*21-t*.8),y=6+k*3.4+2*Math.sin(u*6+k+t*.35);g.p(i,0,x,y,z);g.p(i,1,x,y+10+3*Math.sin(u*14+t*.9+k),z)}g.ok(1)}))};
const flocos=(S,n,v=1,vento=.25,r=.028)=>{const m=new T.InstancedMesh(bo(r,6,5),LUZ('#ffffff'),n),q=new T.Matrix4,e=new T.Matrix4;m.frustumCulled=false;S.s.add(m);S.anim.push((l,t)=>{for(let i=0;i<n;i++){const W=11,H=7,x=((hs(i,1)*W+t*vento*(.7+.6*hs(i,5))*4)%W+W)%W-W/2+.15*Math.sin(t*2+i),y=H-((hs(i,2)*H+t*v*(.6+.7*hs(i,3)))%H),z=hs(i,4)*8-4,k=.6+hs(i,6);q.makeScale(k*(1+vento*1.2),k,k);q.setPosition(x,y,z);m.setMatrixAt(i,q)}m.instanceMatrix.needsUpdate=true})};
/* neve em volta, morros, pinheiros */
const lugar=(S,o={})=>{const p=S.s,n=NEVE();chao(p,o.neve||'#dcebff',60);for(const[x,z,r]of[[-9,-14,6],[7,-17,8],[0,-22,9],[-17,-20,8],[17,-20,7]])add(p,bo(r,36,20),n,x,-r*.55,z).castShadow=false;for(const[x,z,s]of[[-4.3,-5,1.15],[4.4,-6,1.3],[-6.5,-9,1.6],[6.9,-10,1.7],[2.9,-9,1.2],[-2.7,-10,1.4]])pinheiro(p,x,z,s);for(const[x,z,r]of[[-2.3,1.2,.3],[2.35,.9,.36],[-1.95,-.4,.42]])add(p,bo(r,20,14),n,x,0,z,{s:[1.4,.7,1]});
 const la=add(p,new T.CircleGeometry(1,48),M('#7fc4ea',.12,.25),.25,.012,4.55,{rx:-PI/2,s:[1.15,.5,1]});la.castShadow=false;const lb=add(p,ro(1,.07,PI*2,48),n,.25,.0,4.55,{rx:PI/2,s:[1.17,.52,1]});
 const b=gr(p,-2.45,0,-1.6);b.scale.setScalar(.75);add(b,bo(.62,24,18),n,0,.45,0);add(b,bo(.44,24,18),n,0,1.2,0);add(b,con(.07,.4,12),M('#ff8a2a',.6),0,1.2,.55,{rx:PI/2});for(const k of[-1,1])add(b,bo(.055,10,8),M(INK,.3),k*.15,1.33,.4);add(b,ro(.36,.09,PI*2,24),M('#4be08a',.9),0,.88,.02,{rx:PI/2});b.visible=o.boneco!==0};
/* ele, de casaco, contando do lado do iglu (na fase final o lugar dele está vazio) */
const vigia=(p,x=1.95,z=-.9)=>{const g=gr(p,x,0,z);add(g,bo(.62,24,16),NEVE(),0,.12,0,{s:[1.15,.95,.9]});const q=heroi(g,{roupa:'#ff7a2a',calca:'#33415e',y:-.12,s:.62,ry:-.25});add(q.hd,new T.SphereGeometry(.7,30,16,0,PI*2,0,PI*.42),M('#e8403a',.95),0,.12,-.05);add(q.hd,bo(.16,16,12),M('#fff',.95),0,.86,-.05);add(q.tor,ro(.22,.09,PI*2,26),M('#ffd23e',.95),0,.95,.02,{rx:PI/2});q.senta(1);q.g.position.set(0,.05,.1);return q};
/* caminho pela porta: d = quanto falta (ou quanto andou) desde o buraco */
const RC=.5,RETA=.3,FX=.33,ponto=(d,l)=>{const[x,z,a]=ponto0(d,l);return[x+l*FX,z,a]},ponto0=(d,l)=>{if(d<RETA)return[0,ZP+d,0];const a=(d-RETA)/RC;if(a<PI/2)return[l*RC*(1-Math.cos(a)),ZP+RETA+RC*Math.sin(a),a];return[l*(RC+d-RETA-RC*PI/2),ZP+RETA+RC,PI/2]};
const RAIO=2.7;
/* bichos de uma fase: posiciona todo mundo no segundo g */
const anda=(S,F)=>{const E=F.ev.map(e=>{const eu=e[3]=='EU',b=eu?euPin(S.s):pinguim(S.s,e[3]);let gu=null;if(e[2]==0&&e[1]=='e'){gu=gr(S.s);const c=['#ff4a4a','#ffd23e','#4ab8ff','#ff6fc0'][(eu?0:e[3])%4],m=M(c,.6,0,{side:2}),m2=M('#fff',.6,0,{side:2});for(let i=0;i<8;i++)add(gu,new T.SphereGeometry(.62,8,8,i*PI/4,PI/4,0,PI*.42),i%2?m2:m);add(gu,cy(.018,.018,.75,8),M('#5a3a26',.6),0,.27,0)}return{e,b,gu}});
 return g=>E.forEach(({e:[h,d,l],b,gu})=>{const o=b.g;let x=0,y=0,z=0,ry=0,ok=true;if(l){const u=(d=='e'?h-g:g-h)*F.v;ok=u>-.55&&u<4.6;const[a,c,an]=ponto(Math.max(u,-.55),l);x=a;z=c;ry=d=='e'?PI-an*-l*-1:an*l;if(d=='e')ry=PI+an*l;b.pose(g,1,0)}
  else if(d=='e'){const u=h-g;ok=u>-.5&&u<1.9;y=BY+.12+Math.max(-1.6,u<0?u*4:u*1.75);x=.12*Math.sin(u*5)*cl(u*2);b.pose(g,.5,.35);gu.visible=u>-.02&&u<1.9;gu.position.set(x+.28,y+.95,.15);gu.rotation.z=-.12+.1*Math.sin(u*5);gu.scale.setScalar(sm(-.02,.12,u))}
  else{const u=g-h;ok=u>-.08&&u<1.5;const w=Math.max(0,u);y=BY-.6+w*6.2-w*w*5.2;x=w*2.3;z=.55*w;b.pose(g*1.5,1,1);ry=w*7}
  o.visible=ok;o.position.set(x,y,z);o.rotation.y=ry})};
const AMBS=[
 S=>{S.amb('noite',{x:1.15,raio:6,si:1.9,hi:1.25,d:[-30,50,50]});aurora(S,'rgba(60,255,170,.85)','rgba(40,120,255,.45)')},
 S=>{S.amb('noite',{a:'#1a0f45',b:'#43217a',c:'#8a4aa0',x:1.12,raio:6,sol:'#ffd0a0',si:2.3,hc:'#b090ff',hi:1.2,d:[40,45,50]});aurora(S,'rgba(255,90,210,.8)','rgba(110,60,255,.5)')},
 S=>{S.amb('tarde',{a:'#1b3a8c',b:'#5a7ad0',c:'#ffb0a0',x:1,raio:6.5,si:2.4,hi:1.2,d:[-45,40,45]});aurora(S,'rgba(90,255,230,.5)','rgba(90,120,255,.3)',.6)},
 S=>{S.amb('noite',{a:'#2a4a78',b:'#4a72a4',c:'#8fb4d8',x:1.05,raio:6.5,sol:'#dfeaff',si:1.7,hi:1.5,hc:'#cfe2ff',d:[20,60,40],fog:[5,26],fogc:'#8fb4d8',n:0})},
 S=>{S.amb('noite',{a:'#05021f',b:'#2a0a52',c:'#7a1a6a',x:1.18,raio:6,sol:'#fff0d0',si:2.2,hi:1.2,hc:'#a0b0ff',d:[-20,55,50]});aurora(S,'rgba(255,220,60,.75)','rgba(255,60,120,.5)',.8)}];
const base=(S,F)=>{semente(500+F.n);AMBS[F.n-1](S);lugar(S);flocos(S,F.n==4?520:130,F.n==4?3.2:.7,F.n==4?1.1:.08,F.n==4?.04:.028);const I=iglu(S.s,{cima:F.n==3?'#ff7a2a':F.n==5?'#ffd23e':0});let q=null;if(F.n<5)q=vigia(S.s);else{const g=gr(S.s,1.95,0,-.9);add(g,bo(.62,24,16),NEVE(),0,.12,0,{s:[1.15,.95,.9]});add(g,new T.SphereGeometry(.42,26,14,0,PI*2,0,PI*.5),M('#e8403a',.95),0,.66,.1,{rx:.25});add(g,bo(.1,14,10),M('#fff',.95),0,1.08,.2)}return{I,q}};
const CAMS=[[[0,[0,2.75,7.3],[0,.45,0]],[1,[0,2.6,6.7],[0,.45,0]]],
 [[0,[-.75,1.75,7.2],[0,.45,0]],[1,[.55,1.8,6.9],[0,.45,0]]],
 [[0,[.5,3.5,8.4],[0,1.2,0]],[1,[-.4,3.2,8.0],[0,1.2,0]]],
 [[0,[2.5,2.3,6.9],[0,.45,.2]],[.5,[0,2.2,7.2],[0,.45,.2]],[1,[-2.5,2.4,6.9],[0,.45,.2]]],
 [[0,[-.5,3.4,8.6],[0,1.2,0]],[.5,[.45,3.6,8.2],[0,1.2,0]],[1,[0,3.3,8.0],[0,1.2,0]]]];
const jogo=F=>cena(F.a,F.r,S=>{const{I,q}=base(S,F),f=anda(S,F),n=conta(S.s,0,F.n==3||F.n==5?3.05:2.3,1.2,F.n==3||F.n==5?.95:.85,F.c-F.a,.52),v=nat(S);S.cam(CAMS[F.n-1],F.n==4?{rola:t=>.025*Math.sin(t*1.7)}:{});
 return t=>{v(t);const g=t+F.a;f(g);n(t);I.luz(g);const im=F.ev.reduce((s,e)=>s+(g>e[0]?Math.exp(-(g-e[0])*9)*Math.sin((g-e[0])*30):0),0);I.g.scale.set(1+.02*im,1-.025*im,1+.02*im);
  if(q){const pr=F.ev.find(e=>e[0]>g-.1);q.vive(g);q.boc(0,g);q.pal(0);q.cenho(-.15);q.olha(pr?pr[2]*.7-.2:-.6,pr&&pr[2]==0?.8:-.35);q.boca(g>F.q?'o':'sorri');q.hd.rotation.y=-.25+(pr?pr[2]*.3:0);q.hd.rotation.z=.05*Math.sin(g*3);const k=Math.sin(g*7)*.12;q.braco(0,.3,1.3+k,1.4);q.braco(1,.3,1.3-k,1.4)}}});
/* a resposta: o iglu sobe e mostra todos */
const LUGARES=n=>{const fr=Math.min(3,n>5?3:Math.ceil(n/2+(n==2?1:0))),L=[];if(n<=3){for(let i=0;i<n;i++)L.push([(i-(n-1)/2)*.86,0,.75])}else{const tr=n-fr;for(let i=0;i<fr;i++)L.push([(i-(fr-1)/2)*.84,0,1.0]);for(let i=0;i<tr;i++)L.push([(i-(tr-1)/2)*(tr>3?.72:.86),.62,.0])}return L};
const confete=(S,A,n=90)=>{const m=new T.InstancedMesh(new T.PlaneGeometry(.1,.07),new T.MeshBasicMaterial({side:2,color:'#fff'}),n),q=new T.Matrix4,r=new T.Quaternion,e=new T.Euler,c=new T.Color;for(let i=0;i<n;i++)m.setColorAt(i,c.set(['#ff4a4a','#ffd23e','#4be08a','#4ab8ff','#ff6fc0'][i%5]));m.frustumCulled=false;S.s.add(m);return t=>{for(let i=0;i<n;i++){const u=t-A-.25*hs(i,9),k=u>0?1:0,a=hs(i,1)*6.283,s=1+2.2*hs(i,2);e.set(u*5+i,u*7,i);q.compose(V(Math.cos(a)*s*Math.min(u,1.2)*1.1,1.2+u*(3.2+2.5*hs(i,3))-u*u*3.1,.9+Math.sin(a)*s*.5*u),r.setFromEuler(e),V(k,k,k));m.setMatrixAt(i,q)}m.instanceMatrix.needsUpdate=true}};
const mostra=(F,a,b,cam,extra)=>cena(a,b,S=>{const{I,q}=base(S,F),D=dentro(F,F.r),L=LUGARES(D.length);if(D.length>3)add(S.s,bx(3.1,.62,.95,.1),M('#bfe0fa',.4),0,.3,-.02);
 if(D.includes('EU')){const i=D.indexOf('EU');[D[i],D[1]]=[D[1],'EU']}
 const B=D.map((k,i)=>{const eu=k=='EU',o=eu?euPin(S.s,.36):pinguim(S.s,k,.5);o.g.position.set(...L[i]);return{o,eu,p:L[i],i}}),n=letraN(S.s,String(D.length),AM),v=nat(S),cf=confete(S,F.r-a+.1),h=brilho(S.s,0,1.2,-1.4,.01,'#ffcf70',.22),ny=D.length>3?2.95:2.2;n.position.set(0,ny,.6);S.cam(cam,{rola:t=>treme(t+a,F.r+.02,.03)});const ex=extra&&extra(S,B,I);
 return t=>{v(t);const g=t+a,u=g-F.r,k=u<0?0:u;I.luz(g);I.g.position.set(0,k*k*22+k*1.5,-k*2);I.g.rotation.set(-k*.7,0,k*.9);I.g.visible=k<.8;h.scale.setScalar(5*sm(.05,.3,u)+.001);B.forEach(({o,eu,p,i})=>{const s=mola(u,.06+i*.04,.4);o.pose(g+i*.2,.8,.55+.45*Math.sin(g*6+i*2));if(eu){o.q.boca('aberta')}o.g.position.set(p[0],p[1]+.16*Math.abs(Math.sin(g*8+i*1.1)),p[2]);o.g.rotation.y=.18*Math.sin(g*4+i);o.g.scale.setScalar((eu?.36:.5)*(.8+.2*s))});const w=mola(u,.12,.45);pop(n,1.0*w*(1+.05*Math.sin(g*9)));n.rotation.z=.06*Math.sin(g*5);cf(t);
  if(q){q.vive(g);q.boc(0,g);q.pal(0);q.cenho(-.3);q.boca('aberta');if(fala(g))diz(q,g);q.olha(-.6,.1);q.hd.rotation.y=-.35;q.braco(0,2.2+.3*Math.sin(g*14),0,.3);q.braco(1,2.2-.3*Math.sin(g*14),0,.3)}ex&&ex(t,g,u,n)}});
FASES.forEach(F=>{jogo(F);if(F.n<5)mostra(F,F.r,F.b,[[0,[0,2.4,F.n<3?6.3:6.9],[0,F.n<3?.85:1.05,.4]],[1,[F.n%2?.25:-.25,2.3,F.n<3?5.8:6.4],[0,F.n<3?.85:1.05,.4]]])});
const F5=FASES[4];
mostra(F5,36.2,37.95,[[0,[0,2.5,7.2],[0,1.05,.4]],[1,[0,2.4,6.6],[0,1.05,.4]]]);
/* "um deles... era eu!": a câmera entra e ele tira o capuz */
mostra(F5,37.95,39.3,[[0,[.2,1.35,3.9],[0,1.05,1]],[.35,[.05,1.2,2.95],[0,1.02,1]],[1,[-.05,1.18,2.75],[0,1.02,1]]],(S,B)=>{const e=B.find(b=>b.eu),h=e.o.q.hd.children.at(-1);return(t,g,u,n)=>{n.visible=false;const k=sm(.12,.35,t);const q=e.o.q;q.boc(0,g);diz(q,g,'aberta');q.ri(.75*sm(.75,.85,t));q.cenho(-.3);h.rotation.x=-1.25*k;h.position.set(0,-.15*k,-.3*k);e.o.g.rotation.y=.1*Math.sin(g*5);e.o.g.position.y=.06*Math.abs(Math.sin(g*8));q.braco(0,2.3+.25*Math.sin(g*13),0,.3);q.braco(1,2.3-.25*Math.sin(g*13),0,.3)}});
/* final: todo mundo escorregando de barriga atrás dele, e a neve cai na cabeça no "Ah, tá!" */
cena(39.3,41.4,S=>{semente(610);AMBS[0](S);lugar(S);flocos(S,130,.7,.08);S.exp=1.35;const e=euPin(S.s,1),q=e.q,h=q.hd.children.at(-1),v=nat(S);h.rotation.x=-1.25;h.position.set(0,-.15,-.3);q.g.position.set(0,-.2,.6);const P=[0,2,4,5,8,9].map((i,k)=>{const o=pinguim(S.s,i,.72);return{o,k,l:k%2?1:-1}});S.cam([[0,[.25,2.5,5.6],[0,1.72,0]],[1,[-.15,2.45,5.0],[0,1.75,0]]]);
 return t=>{v(t);const g=t+39.3;e.pose(g,.25,0);diz(q,g,'sorri');q.cenho(-.2);q.malandro(.6*(1-sm(1.1,1.3,t)));q.olha(0,0);const pt=sm(1.15,1.35,t);q.braco(0,mix(.9,.5,pt),mix(.8,1.0,pt),1.3);q.braco(1,mix(.9,.5,pt),mix(.8,1.0,pt),1.3);q.g.position.y=-.2+.05*Math.abs(Math.sin(g*6));P.forEach(({o,k,l})=>{const u=t*1.9-1.1+(k*.77)%2.4,x=l*(2.9-u*1.9);o.pose(g,.3,1);o.g.position.set(x,.28+.05*Math.sin(g*9+k),-.7-k*.42);o.g.rotation.set(0,0,0);o.g.rotation.order='YXZ';o.g.rotation.y=-l*PI/2;o.g.rotation.x=1.35})}});
cena(41.4,44.5,S=>{semente(620);AMBS[1](S);lugar(S);flocos(S,130,.7,.08);const e=euPin(S.s,1),q=e.q,h=q.hd.children.at(-1),v=nat(S);q.g.position.set(0,-.2,.6);const O=[1,6].map((i,k)=>({o:pinguim(S.s,i,1.0),l:k?1:-1})),nv=gr(S.s),m=NEVE();for(const[x,y,z,r]of[[0,0,0,.42],[.34,-.1,.1,.3],[-.34,-.1,.08,.32],[0,.16,0,.3]])add(nv,bo(r,20,14),m,x,y,z);S.cam([[0,[-.15,2.6,3.5],[0,2.28,.5]],[.72,[.1,2.55,2.9],[0,2.3,.5]],[1,[0,2.6,3.3],[0,2.32,.5]]],{rola:t=>.03*Math.sin(t*1.5)+treme(t,2.36,.04)});
 return t=>{v(t);const g=t+41.4,c=t-2.36,ah=c>0?1:0;e.pose(g,.12,0);h.rotation.x=-1.25;h.position.set(0,-.15,-.3);diz(q,g,'sorri');q.cenho(.1);q.malandro(.8*(1-ah));q.olha(ah?0:.5*Math.sin(t*2.2),ah&&c<.35?.9:0);q.susto(ah?.7*Math.exp(-c*3):0);q.ri(.7*sm(.5,.62,c));q.braco(0,.4,.3,.8);q.braco(1,.35+.05*Math.sin(g*8),mix(.3,1.35,(1-ah)*sm(.1,.4,t)),1.9);
  const y=c<0?5.4-Math.max(0,t-1.9)*0+(-(t-1.86)*(t-1.86)*(t>1.86?8.6:0)):3.05-.02*Math.sin(c*20)*Math.exp(-c*6);nv.position.set(0,Math.max(c<0?3.05:0,y)-.0,.55);nv.scale.set(c>0?1.12+.25*Math.exp(-c*9):1,c>0?.8-.2*Math.exp(-c*9):1,1);nv.visible=t>1.8;
  O.forEach(({o,l},i)=>{const w=mola(t,.25+i*.18,.5);o.pose(g+i,.35,ah*.9);o.g.position.set(l*mix(2.6,1.02,w),.35+.08*Math.abs(Math.sin(g*6+i)),.15);o.g.rotation.y=-l*.35})}});
/* letreiros */
const T1={y:-90,s:190};hud(-1,2.75,'CONTA OS PINGUINS!',{...T1,cor:AM});hud(5.4,6.45,'FÁCIL!',{...T1,cor:'#ffffff'});
hud(6.6,7.35,'FASE 2',{...T1,cor:AM});hud(7.4,10.35,'ENTRA E SAI!',{...T1,cor:'#ffffff'});
hud(13.6,14.35,'FASE 3',{...T1,cor:AM});hud(14.4,17.95,'OLHA EM CIMA!',{...T1,cor:'#ffffff'});
hud(21.2,21.95,'FASE 4',{...T1,cor:AM});hud(22.0,25.8,'LÁ VEM NEVE!',{...T1,cor:'#ffffff'});
hud(28.9,29.6,'FASE FINAL',{...T1,cor:'#ff6a5a'});hud(29.65,34.25,'NÃO PISCA!',{...T1,cor:AM});
for(const F of FASES)hud(F.q,F.r-.03,'QUANTOS LÁ DENTRO?',{...T1,cor:AM});
hud(38.1,39.25,'ERA EU!',{...T1,cor:AM});hud(39.4,40.6,'ERROU EM QUAL?',{...T1,cor:'#ffffff'});hud(40.65,41.35,'COMENTA O NÚMERO!',{...T1,cor:AM});hud(41.55,43.7,'PRÓXIMO: MEMÓRIA!',{...T1,cor:AM});hud(43.8,44.45,'AH, TÁ!',{...T1,cor:AM});
/* número da fase sempre na tela, para jogar e comentar sem som */
FASES.forEach(F=>hud(F.a-(F.n==1?1:0),F.b-(F.n==5?1.35:0),'FASE '+F.n,{y:-217,s:84,cor:'#ffffff'}));
