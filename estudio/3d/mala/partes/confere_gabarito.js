// node confere_gabarito.js : confere que a resposta sai da própria lista
const fs=require('fs');const{F1,F2,F3,F4,F5,PS,FASES}=new Function(fs.readFileSync(__dirname+'/ev.js','utf8')+';return{F1,F2,F3,F4,F5,PS,FASES}')();let ok=1;const d=(n,c,m)=>{ok&=!!c;console.log('fase',n,c?'OK':'ERRO',m)};
const muda=F=>F.antes.map((x,i)=>[x,F.depois[i]]).filter(([a,b])=>a!==b);
let m=muda(F1);d(1,m.length==1&&m[0][0]==F1.resp&&m[0][1]===null,'sumiu: '+m);
m=muda(F2);d(2,m.length==1&&m[0].join()==F2.resp.join(),'mudou: '+m.join(' -> '));
d(3,!muda(F3).length&&F3.cores[F3.resp[0]][0]==F3.resp[1]&&new Set(Object.values(F3.cores).map(x=>x[0])).size==4,'chapéu '+F3.cores.chapeu);
d(4,F4.malas.filter(x=>x[2]==F4.resp[0]).length==1&&F4.malas.find(x=>x[2]==F4.resp[0])[0]==F4.resp[1]&&F4.s+4*F4.passo<=F4.c,'coroa na '+F4.malas.find(x=>x[2]=='coroa')[0]);
d(5,F5.bichos.includes(F5.resp)&&new Set(F5.antes).size==8,'bicho '+F5.resp);
for(const F of FASES)d(F.n,F.c+3*PS<=F.r,'tempo de ver '+(((F.f??F.s+4*F.passo)-(F.ab??F.s)).toFixed(2))+' s, contagem ate '+(F.c+3*PS).toFixed(2));
process.exit(ok?0:1)
