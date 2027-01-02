// node confere_gabarito.js : segue cada caminho pela lista e confere a resposta
const fs=require('fs');const{F1,F2,F3,F4,F5,FASES,PS,desce}=new Function(fs.readFileSync(__dirname+'/ev.js','utf8')+';return{F1,F2,F3,F4,F5,FASES,PS,desce}')();let ok=1;const d=(n,c,m)=>{ok&=!!c;console.log('fase',n,c?'OK':'ERRO',m)},fim=(F,e)=>desce(F.rows,e).pop()+1;
for(const F of[F1,F2,F4,F5]){d(F.n,F.rows.every(p=>p.length==F.N&&new Set(p).size==F.N),'cada andar é uma troca válida');const S=F.rows.length&&[...Array(F.N)].map((_,i)=>fim(F,i+1));d(F.n,new Set(S).size==F.N,'saídas '+S)}
d(1,fim(F1,F1.ent)==F1.resp,'cai na '+fim(F1,F1.ent));d(2,[1,2,3,4].filter(e=>fim(F2,e)==F2.pato).join()==String(F2.resp),'só a entrada '+F2.resp+' chega no pato');
d(3,[1,2,3,4].filter(b=>!F3.rolhas.includes(b)&&b!=F3.furado).join()==String(F3.resp),'só o balde '+F3.resp+' enche');
d(4,fim(F4,F4.ent)==F4.resp,'pipa '+fim(F4,F4.ent));d(5,fim(F5,F5.ent)==F5.resp&&fim(F5,F5.ent0)!=F5.resp,'cai na '+fim(F5,F5.ent)+' (se ficasse na '+F5.ent0+', cairia na '+fim(F5,F5.ent0)+')');
d(0,FASES.every((f,i)=>f.a<f.c&&Math.abs(f.c+3*PS-f.r)<.11&&f.r<f.s&&f.s<f.b&&(i==4||f.b==FASES[i+1].a)),'tempos em ordem');process.exit(ok?0:1)
