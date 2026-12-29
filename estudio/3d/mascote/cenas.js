/* poses do personagem para o painel, fundo transparente (feitas por mascote.py) */
const POSE=[
 q=>{q.boca('sorri');q.braco(1,2.35,.1,.35,.35);q.braco(0,.2,0,.2);q.cab.rotation.z=.08},
 q=>{q.boca('aberta');q.braco(1,2.7,.1,.2,-.25);q.braco(0,.25,.1,.3);q.cab.rotation.z=-.07;q.cenho(-.15)},
 q=>{q.boca('aberta');q.braco(0,2.6,0,.25);q.braco(1,2.6,0,.25);q.per[0].o.rotation.set(-.7,0,-.25);q.per[1].o.rotation.set(-.5,0,.3);q.per[0].j.rotation.x=1.2;q.per[1].j.rotation.x=1.0;q.hd.rotation.x=-.12},
 q=>{q.boca('aberta');q.braco(0,.35,1.0,1.25,-.1);q.braco(1,.3,.5,1.2,.1);q.olha(-.6,.3);q.cab.rotation.set(-.05,-.25,.06)},
 q=>{q.boca('o');q.braco(0,.45,.8,1.0,-.1);q.braco(1,.5,.8,1.1,.1);q.olha(-.6,.3);q.cenho(-.2);q.cab.rotation.set(-.08,-.25,-.04)},
 q=>{q.boca('reta');q.pal(1);q.braco(0,.1,0,.1);q.braco(1,.1,0,.1);q.cab.rotation.set(.22,.1,.2)}];
POSE.forEach((f,i)=>cena(i,i+1,S=>{S.luz({sol:'#fff0d8',si:2.7,hc:'#eef2ff',hg:'#9a8a90',hi:.95,e:.6,x:1,d:[30,60,60],raio:4});const q=pessoa(S.s,{ry:-.12,s:1});q.pal(0);f(q);S.cam([[0,[0,1.75,8.2],[0,1.42,0]],[1,[0,1.75,8.2],[0,1.42,0]]],{fov:26,mao:0,vz:.5});window.FUNDO=c=>S.s.background=new T.Color(c);return()=>{}}));
