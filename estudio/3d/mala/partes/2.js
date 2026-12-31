/* ===== cenas ===== */
const TT={y:-90,s:190},letra=(a,b,x,c='#ffffff')=>hud(a,b,x,{...TT,cor:c});
const estudo=(q,g,F,ab)=>{/* jeito dele enquanto a pessoa pensa */q.vive(g);q.boc(0,g);q.pal(0);q.susto(0);const pen=g>F.v-.3&&g<F.r?1:0,fi=sm(F.r,F.r+.2,g);q.cenho(-.2+.3*pen);diz(q,g,pen?'reta':'sorri');q.malandro(.75*pen*(fala(g)?0:1));q.ri(.8*fi*(fala(g)?0:1));q.olha(-.15+.25*Math.sin(g*2.2),-.75*(1-fi)+.0*pen);q.hd.rotation.x+=.12*(1-fi);q.hd.rotation.z=.06*Math.sin(g*2.8)+.06*pen;
 q.braco(0,mix(.75,2.4+.25*Math.sin(g*14),fi),.1*(1-fi),mix(.9,.35,fi),0);q.braco(1,mix(.75,2.4-.25*Math.sin(g*14),fi),.1*(1-fi),mix(.9,.35,fi),0);q.quad.position.y=.98+.05*fi*Math.abs(Math.sin(g*8))};
const COR={1:'#e8283a',2:'#12a6a0',3:'#7a4be0',5:'#ff4f8a'},ORA={1:'manha',2:'dia',3:'tarde',4:'noite',5:'roxo'};
/* câmera de cada fase */
const CM={1:[[0,[.25,4.55,6.35],[0,1.95,-.35]],[.5,[-.1,4.45,6.0],[0,1.95,-.35]],[1,[.1,4.3,5.6],[0,1.95,-.35]]],
 2:[[0,[-1.25,4.5,6.2],[-.05,1.95,-.35]],[.55,[.7,4.6,6.1],[0,1.95,-.35]],[1,[.35,4.3,5.6],[0,1.95,-.35]]],
 3:[[0,[.9,4.9,6.0],[0,1.95,-.35]],[.5,[-.6,4.7,6.2],[0,1.95,-.35]],[1,[-.1,4.3,5.6],[0,1.95,-.35]]],
 5:[[0,[0,5.0,6.7],[0,1.95,-.35]],[1,[.2,4.6,6.0],[0,1.95,-.35]]]};for(const k in CM)CM[k]=zo(CM[k],k==5?.76:.8,.1);
/* mala que chega pela esteira, abre, fecha e volta a abrir */
const jogoMala=(S,F,o={})=>{const w=saguao(S,ORA[F.n],{av:.12*F.n}),pi=pilha(S.s),q=turista(S.s),m=mala(S.s,COR[F.n]),V0=VAGAS(F.antes.length);m.g.position.y=YB;
 const cr=F.cores||{},A=F.antes.map((n,i)=>{const g=objeto(m.g,n,n=='relogio'?.95:.84,cr[n]&&cr[n][1]);g.position.set(...V0[i]);return g}),D=o.gesso?F.antes.map((n,i)=>{const g=pinta(objeto(m.g,n,.84,cr[n]&&cr[n][1]),M('#f3f1ee',.85));g.position.set(...V0[i]);return g}):null;
 const n=conta(S.s,-.42,3.05,-.75,.8,F.c-F.a,PS),v=nat(S),cf=papel(S.s,60,F.r-F.a+.05,0,YB+.9,.3,1.1);
 const abre=g=>{const u=F.n==1?1:sm(F.ab,F.ab+.22,g);return u*(1-sm(F.f,F.f+.26,g))+(F.v?sm(F.v,F.v+.24,g):0)};
 return{w,pi,q,m,A,D,V0,cf,f(t){const g=t+F.a,ab=abre(g);v(F.n==1?t+.3:t);const x=F.n==1?0:-5.2*Math.pow(1-sm(F.a-.12,F.a+.28,g),1);m.g.position.x=x;w.rola(x);m.abre(ab);const bt=g>F.f+.24?Math.exp(-(g-F.f-.24)*11)*Math.sin((g-F.f-.24)*34):0;m.g.scale.set(1+.03*bt,1-.06*bt,1+.03*bt);
  const dep=g>F.f+.3;A.forEach((o2,i)=>{o2.visible=ab>.12;o2.scale.set(1,.6+.4*sm(.1,.6,ab),1);o2.position.set(...V0[i]);o2.position.y+=.03*Math.abs(Math.sin(g*5+i*1.3));o2.rotation.set(0,.12*Math.sin(g*2+i),0)});n(t);cf(t);pi.l.pose(g,.3);estudo(q,g,F,ab);return{g,ab,dep}}}};
const pulo=(o,u,h=.55)=>{o.position.y+=u<0?0:h*mola(u,0,.35)+.09*Math.abs(Math.sin(u*7));o.rotation.y=u<0?o.rotation.y:Math.sin(u*4)*.6;const k=1+.35*sm(0,.2,u);o.scale.multiplyScalar(k)};
/* FASE 1: o que sumiu? */
cena(F1.a,F1.b,S=>{const J=jogoMala(S,F1),K=letraN(J.m.g,'?',AM);S.cam(CM[1]);return t=>{const{g,ab,dep}=J.f(t),i=F1.depois.indexOf(null),u=g-F1.r;if(dep){J.A[i].visible=u>0;if(u>0)pulo(J.A[i],u)}K.visible=dep&&u<0&&ab>.5;K.position.set(J.V0[i][0],.47,J.V0[i][2]);K.scale.setScalar(.42*(1+.08*Math.sin(g*9)))}});
/* FASE 2: a banana virou telefone */
cena(F2.a,F2.b,S=>{const J=jogoMala(S,F2),i=F2.antes.indexOf('banana'),Te=objeto(J.m.g,'telefone',.84);S.cam(CM[2]);return t=>{const{g,ab,dep}=J.f(t),u=g-F2.r,B=J.A[i];/* na resposta: gira e mostra a banana, gira de novo e volta o telefone */
 const ba=u>.18&&u<.8,tr=u>0?Math.min(1,Math.abs(u-.18)/.16,Math.abs(u-.8)/.16):1;Te.visible=dep&&ab>.12&&!ba;B.visible=(!dep||ba)&&ab>.12;Te.position.set(...J.V0[i]);Te.position.y+=.03*Math.abs(Math.sin(g*5+i*1.3));Te.rotation.set(0,.12*Math.sin(g*2+i),0);Te.scale.set(1,.6+.4*sm(.1,.6,ab),1);for(const o of[Te,B])if(u>0){pulo(o,u,.5);o.scale.x*=Math.max(.05,tr)}}});
/* FASE 3: tudo fica branco; de que cor era o chapéu? */
cena(F3.a,F3.b,S=>{const J=jogoMala(S,F3,{gesso:1}),i=F3.antes.indexOf('chapeu'),an=anel(S.s,.5);S.cam(CM[3]);return t=>{const{g,ab,dep}=J.f(t),u=g-F3.r;J.A.forEach((o,k)=>{const cor=u>(k==i?0:.35);o.visible=o.visible&&(!dep||cor);const d=J.D[k];d.visible=dep&&!cor&&ab>.12;d.position.copy(o.position);d.scale.copy(o.scale);d.rotation.copy(o.rotation);if(k==i){if(u>0)pulo(o,u,.6);else if(dep)d.position.y+=.1*Math.abs(Math.sin(g*6))}});an.g.visible=false}});
/* FASE 4: quatro malas em pé e um raio X que passa por cima delas */
const malaPe=(p,cor,it)=>{const g=gr(p),m=M(cor,.4,.05),e=M(C(cor,'#000',.35),.5),c=gr(g);add(c,bx(.86,1.15,.5,.12),m,0,.68,0);for(let i=0;i<4;i++)add(c,bx(.045,.98,.03,.01),M(C(cor,'#fff',.25),.45),-.27+i*.18,.68,.252);for(const k of[-1,1]){add(g,bo(.075,14,10),M('#1b1f28',.6),k*.32,.075,.1);add(c,cy(.022,.022,.36,8),M('#d8dde6',.25,.7),k*.17,1.4,-.1)}add(c,bx(.44,.07,.09,.03),e,0,1.58,-.1);
 const x=gr(g);add(x,bx(.88,1.17,.52,.12),M('#0a1c4a',.35,0,{emissive:'#0d3a8a',emissiveIntensity:.35}),0,.68,0);const br=new T.ShapeGeometry(new T.Shape([[-.37,-.51],[.37,-.51],[.37,.51],[-.37,.51]].map(q=>new T.Vector2(...q))));add(x,br,LUZ('#0b2f7a'),0,.68,.268);const o=objeto(x,it,.98);pinta(o,M('#c8fbff',.5,0,{emissive:'#4fe0ff',emissiveIntensity:.62}));if(it=='coroa')o.q.rotation.y=PI/5;o.q.traverse(z=>z.castShadow=false);o.position.set(0,.3,.42);o.scale.set(1,1,.3);const h=brilho(x,0,.68,.6,1.7,'#3fc8ff',.35);x.visible=false;return{g,c,x,o}};
const XM=[-1.38,-.46,.46,1.38];
cena(F4.a,F4.b,S=>{const F=F4,w=saguao(S,'noite',{av:.3}),pi=pilha(S.s),q=turista(S.s),K=F.malas.map(([,c,it],i)=>{const k=malaPe(S.s,c,it);k.g.position.set(XM[i],YB,.1);return k}),n=conta(S.s,-.42,3.3,-.3,.85,F.c-F.a,PS),v=nat(S),cf=papel(S.s,60,F.r-F.a+.05,XM[2],YB+1.6,.3);
 /* o arco do raio X */
 const ar=gr(S.s),bm=M('#e4e9f4',.3,.4),li=emis('#4fe0ff',.8);for(const s of[-1,1]){add(ar,bx(.09,1.72,.72,.04),bm,s*.505,YB+.78,.1);add(ar,bx(.03,1.55,.05,.01),li,s*.505,YB+.78,.475)}add(ar,bx(1.12,.2,.72,.06),bm,0,YB+1.72,.1);add(ar,bx(.8,.05,.05,.02),li,0,YB+1.72,.475);const lz=new T.PointLight('#4fe0ff',9,5,1.6);lz.position.set(0,YB+1.1,1.2);ar.add(lz);
 const co=objeto(S.s,'coroa',1.15);S.cam([[0,[.7,3.7,6.6],[0,1.95,-.3]],[.4,[-.35,3.6,6.35],[0,1.95,-.3]],[.8,[.2,3.6,6.2],[0,1.95,-.3]],[1,[.35,3.5,5.7],[.15,1.95,-.3]]]);
 return t=>{v(t);const g=t+F.a,ch=-6*(1-sm(F.a-.1,F.a+.42,g)),u=g-F.r;w.rola(ch);/* passo a passo: para em cada mala */
  const z=(g-F.s)/F.passo;let X;if(z<0)X=mix(-3.4,XM[0],sm(-.9,0,z));else{const i=Math.min(3,Math.floor(z)),f=z-i;X=i<3?mix(XM[i],XM[i+1],sm(.78,1,f)):XM[3];if(z>4)X=mix(XM[3],3.6,sm(4,4.5,z))}ar.position.x=X;ar.visible=g<F.c;
  K.forEach((k,i)=>{const on=(z>=i&&z<i+.86&&z<4)||(u>.3&&i!=2);k.g.position.x=XM[i]+ch;k.c.visible=!on;k.x.visible=on;const p=u>0&&i==2?1:0;k.g.position.y=YB+(g>F.s+4*F.passo&&u<0?.03*Math.abs(Math.sin(g*6+i)):0)+.12*p*Math.abs(Math.sin(u*7));k.g.scale.setScalar(1+.08*p*mola(u,0,.3));});
  const cs=sm(.05,.5,u),ca=u>.5?.05*Math.abs(Math.sin(u*8)):0;co.visible=u>.05;co.position.set(mix(XM[2],.62,cs),mix(YB+1.1,3.2,cs)+.75*Math.sin(PI*cs)+ca,mix(.3,-1.62,cs));co.scale.set(mix(.5,1.5,cs),mix(.5,1.15,cs),mix(.5,1.5,cs));co.rotation.y=5*(1-cs);n(t);cf(t);pi.l.pose(g,.3);
  q.vive(g);q.boc(0,g);q.pal(0);const fi=sm(F.r,F.r+.2,g);q.cenho(-.2);diz(q,g,g<F.c?'o':g<F.r?'reta':'sorri');q.susto(g<F.c?.35:0);q.malandro(g>F.c&&g<F.r?.8:0);q.ri(.8*fi*(fala(g)?0:1));q.olha(cl((X-.6)*.7,-1,1)*(g<F.c?1:.2),-.6*(1-fi));q.hd.rotation.y=.18*cl(X-.6,-1,1)*(g<F.c?1:0);q.braco(0,.5+1.9*fi,1.1*(1-fi),.5);q.braco(1,.5+1.9*fi,1.1*(1-fi),.5)}});
/* FASE 5: oito coisas... e a pergunta é outra */
cena(F5.a,F5.q,S=>{const F={...F5,v:0};const J=jogoMala(S,{...F5,v:null,depois:[]});S.cam(CM[5]);return t=>{J.f(t)}});
const BIC={gato:gatoB,papagaio,macaco:macacoB};
cena(F5.q,F5.p,S=>{const F=F5,w=saguao(S,'roxo',{av:.7}),q=turista(S.s,{x:0,y:.55,z:-1.45}),m=mala(S.s,COR[5]),v=nat(S);raios(S,'#ffd27a',.07,-5,3);m.g.position.y=YB;m.abre(0);
 const YM=YB+2*MH,X=[-.92,0,.92],esc=LUZ('#120a26'),B=F.bichos.map((b,i)=>{const s=BIC[b](S.s,.8),c=b==F.resp?BIC[b](S.s,.8):null;pinta(s.g,esc);const h=brilho(S.s,X[i],YM+.5,.05,1.9,'#fff0c0',.6);const k=letraN(S.s,'?',AM);k.scale.setScalar(.3);return{b,s,c,h,k}}),n=conta(S.s,-1.0,3.3,-.6,.85,F.c-F.q,PS),cf=papel(S.s,80,F.r-F.q+.05,0,YM+.6,.4,1.2);
 S.cam([[0,[0,3.3,3.9],[0,2.6,-.8]],[.17,[0,3.3,4.0],[0,2.55,-.8]],[.3,[.12,3.4,5.0],[0,2.0,-.4]],[.75,[-.12,3.35,4.8],[0,2.0,-.4]],[1,[0,3.2,4.3],[0,2.0,-.2]]]);
 return t=>{v(t);const g=t+F.q,u=g-F.r,fi=sm(F.r,F.r+.2,g);w.rola(0);B.forEach(({b,s,c,h,k},i)=>{const en=mola(g,31.95+i*.14,.4),ok=b==F.resp;let e=en*(1+.03*Math.sin(g*6+i));const some=!ok?1-sm(0,.25,u):1;const y=YM+.04*Math.abs(Math.sin(g*5+i));s.g.position.set(X[i],y,.12);s.g.visible=en>0&&(!ok||u<0)&&some>.02;s.g.scale.setScalar(.8*e*some+.001);h.scale.setScalar(1.9*en*some*(ok&&u>0?1.6:1)+.001);k.visible=false;if(ok)s.g.rotation.y=1.3;k.position.set(X[i],YM+.5,.62);k.rotation.z=.12*Math.sin(g*5+i);
   if(c){c.g.visible=u>=0;const z=mola(u,0,.4);c.g.position.set(X[i],YM+.06*z+.12*Math.abs(Math.sin(g*8)),.15);c.g.scale.setScalar(.8*(1+.2*z));c.g.rotation.y=.25*Math.sin(g*4);c.pose(g,1)}});n(t);cf(t);
  q.vive(g);q.boc(0,g);q.pal(0);const es=sm(31.0,31.15,g)*(1-sm(31.75,31.95,g));q.cenho(-.2);diz(q,g,g<F.r?'reta':'sorri');q.malandro(g>33&&g<F.r?.8:0);q.ri(.85*fi*(fala(g)?0:1));q.olha(es*Math.sin(g*8)*.5,-.65*sm(31.8,32,g)*(1-fi));q.hd.rotation.z=.05*Math.sin(g*3);q.hd.rotation.y=.22*es*Math.sin(g*16);
  q.braco(0,.45+.5*es+1.9*fi,(.9+.5*es)*(1-fi),.9*(1-fi)+.5*es*Math.sin(g*16));q.braco(1,.45+.5*es+1.9*fi,(.9+.5*es)*(1-fi),.9*(1-fi)-.5*es*Math.sin(g*16))}});
/* a prova: ele estava lá em todas as fases */
[[F5.p,36.05,F1,1.6],[36.05,36.6,F2,7.4],[36.6,37.2,F3,14.8]].forEach(([a,b,F,g0])=>cena(a,b,S=>{const J=jogoMala(S,F,F.cores?{gesso:1}:{}),an=anel(S.s,.72),K=CM[F.n][1];if(J.D)J.D.forEach(d=>d.visible=false);S.cam([[0,K[1],K[2]],[.35,[mix(K[1][0],PX0,.45),4.0,4.4],[PX0+.35,2.75,-1.6]],[1,[mix(K[1][0],PX0,.6),3.9,3.9],[PX0+.25,2.8,-1.8]]]);
 return t=>{J.f(g0-F.a+t);J.pi.l.pose(t+a,1);an.g.position.set(PX0,2.95,PZ0+.6);an.g.lookAt(cam.position);an.f(t-.12);S.co.fov=38;an.g.visible=t>.12}}));
/* fim: "errou em qual fase?" malas numeradas passando */
cena(F5.b,E1,S=>{const w=saguao(S,'dia',{av:.55}),q=turista(S.s,{x:.1,y:.62,z:-1.5}),l=papagaio(S.s,.62),v=nat(S),K=['#34c46a','#22a8e6','#ffc21e','#ff7a2e','#ff3f4f'].map((c,i)=>{const g=gr(S.s);add(g,bx(.86,1.15,.5,.12),M(c,.4,.05),0,.68,0);for(const k of[-1,1]){add(g,bo(.075,14,10),M('#1b1f28',.6),k*.32,.075,.1);add(g,cy(.022,.022,.3,8),M('#d8dde6',.25,.7),k*.17,1.36,-.1)}add(g,bx(.44,.07,.09,.03),M(C(c,'#000',.35),.5),0,1.52,-.1);const n=letraN(g,String(i+1),'#ffffff');n.scale.setScalar(.62);n.position.set(0,.68,.29);return g});
 S.cam([[0,[.3,3.8,6.3],[0,1.95,-.3]],[1,[-.2,3.6,5.7],[0,1.95,-.3]]]);
 return t=>{v(t);const g=t+F5.b,x=-4.3*(1-sm(0,.95,t));w.rola(x);K.forEach((k,i)=>{k.position.set(x+(i-2)*.93,YB+.1*Math.max(0,Math.sin(g*7-i*1.1)),.1);k.scale.setScalar(.95)});q.vive(g);q.boc(0,g);q.pal(0);q.cenho(-.2);diz(q,g);q.malandro(fala(g)?0:.6);q.olha(0,-.1);q.hd.rotation.z=.07*Math.sin(g*4);q.braco(0,.7,1.2+.2*Math.sin(g*7),1.0);q.braco(1,.7,1.2-.2*Math.sin(g*7),1.0);l.g.position.set(.1,.62+2.98,-1.5);l.g.rotation.y=-.2;l.pose(g,.3)}});
/* gancho: ele vai embora dentro da mala; a tampa fecha no "Ah, tá!" e o papagaio pousa em cima */
cena(E1,FIM,S=>{const w=saguao(S,'tarde',{av:.2}),m=mala(S.s,'#12a6a0'),q=turista(m.g,{x:0,y:-.62,z:-.12,s:.95}),l=papagaio(S.s,.75),v=nat(S),po0=add(S.s,bx(1.0,1.42,.7,.1),M('#ffc42e',.5),1.6,.71,-1.62),st=[0,1,2].map(i=>{const e=add(q.hd,estG(.13,.05),emis(['#ffd23e','#ff5fa8','#4be0ff'][i],.35));return e}),fm=[0,1,2,3,4].map(()=>fumo(S.s,0,0,0,.01,'#ffffff',.5));q.senta(1);m.g.scale.setScalar(1.05);
 S.cam([[0,[-.35,3.5,5.0],[0,2.15,-.1]],[.55,[.3,3.3,4.3],[0,2.2,-.1]],[.84,[.1,3.3,4.3],[0,2.15,-.1]],[1,[0,3.3,4.6],[0,1.95,-.1]]],{rola:t=>treme(t,AH-E1+.2,.04)});
 return t=>{v(t);const g=t+E1,fe=sm(AH,AH+.2,g),u=g-AH-.2;w.rola(t*1.1);m.g.position.set(0,YB+.02*Math.sin(g*9),0);m.abre(1-fe);const bt=u>0?Math.exp(-u*10)*Math.sin(u*32):0;m.g.scale.set(1.05*(1+.05*bt),1.05*(1-.09*bt),1.05);
  q.g.visible=fe<.8;q.vive(g);q.boc(0,g);q.pal(0);const no=sm(40.6,40.8,g)*(1-sm(41.3,41.4,g));q.cenho(-.15);diz(q,g);q.olha(.7*no*Math.cos(g*11),.5*no*Math.sin(g*11));q.hd.rotation.z=.06*Math.sin(g*3)+.16*no*Math.sin(g*10);q.ri(g>41.4&&!fala(g)?.7:0);q.g.scale.set(.95,.95*(1-.55*fe),.95);q.quad.position.y=.98;
  q.braco(0,.45+.4*no,.7+.6*no,1.4+.5*no);q.braco(1,mix(.45+.4*no,2.5+.35*Math.sin(g*13),sm(41.4,41.55,g)),(.7+.6*no)*(1-sm(41.4,41.55,g)),mix(1.4+.5*no,.3,sm(41.4,41.55,g)));
  st.forEach((e,i)=>{const a=g*7+i*2.094;e.visible=no>.02;e.position.set(Math.cos(a)*.72,.62+.06*Math.sin(a*2),Math.sin(a)*.72);e.scale.setScalar(no+.001);e.rotation.y=g*4});
  const po=sm(AH+.12,AH+.36,g);l.g.visible=g>39.2;if(po<=0){l.g.position.set(1.15,YB+.02,-1.0+.0);l.g.position.y=YB+.48;l.g.position.x=1.55;l.g.position.z=-1.5;l.g.rotation.y=-.45;l.pose(g,.3)}else{l.g.position.set(mix(1.55,0,po),mix(YB+.48,YB+2*MH*1.05,po)+.9*Math.sin(PI*po)*.8,mix(-1.5,.1,po));l.g.rotation.y=mix(-.45,0,po);l.pose(g,po<1?1:.3)}
  fm.forEach((f,i)=>{const k=u;f.visible=k>0&&k<.4;f.position.set((i-2)*.7,YB+.45,.95);f.scale.setScalar(.25+1.2*Math.max(0,k));f.material.opacity=.5*(1-k/.4)})}});
/* letreiros */
letra(-1,2.3,'DECORA A MALA!',AM);letra(2.6,4.65,'O QUE SUMIU?',AM);letra(4.7,5.75,'O PATO!',AM);
letra(5.95,8.45,'MAIS COISA!');letra(8.7,11.3,'O QUE MUDOU?',AM);letra(11.4,13.0,'A BANANA!',AM);
letra(13.2,15.8,'OLHA AS CORES!');letra(15.95,18.65,'COR DO CHAPÉU?',AM);letra(18.72,19.75,'AZUL!','#5aa0ff');
letra(19.95,24.1,'RAIO X!','#7feaff');letra(24.16,27.05,'CADÊ A COROA?',AM);letra(27.12,28.15,'NA VERDE!','#5fe88a');
letra(28.28,28.96,'FASE FINAL','#ff6a5a');letra(29.02,30.75,'DECORA TUDO!');letra(31.02,31.8,'ESQUECE A MALA!','#ff6a5a');letra(31.9,34.45,'QUE BICHO TAVA ATRÁS?',AM);letra(34.53,35.45,'O PAPAGAIO!',AM);letra(35.55,37.15,'O VÍDEO INTEIRO!',AM);
letra(37.28,38.35,'ERROU EM QUAL?');letra(38.4,39.1,'COMENTA O NÚMERO!',AM);letra(39.28,41.35,'NÓ NA CABEÇA!',AM);letra(41.42,42.45,'AH, TÁ!',AM);
FASES.forEach(F=>hud(F.a-(F.n==1?1:0),F.b,'FASE '+F.n,{y:-217,s:84,cor:'#ffffff'}));
