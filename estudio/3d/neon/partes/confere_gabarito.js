// node confere_gabarito.js : confere que a resposta sai da própria lista
const fs=require('fs');const{F1,F2,F3,F4,F5,PS,TOM,FASES}=new Function(fs.readFileSync(__dirname+'/ev.js','utf8')+';return{F1,F2,F3,F4,F5,PS,TOM,FASES}')();let ok=1;const d=(n,c,m)=>{ok&=!!c;console.log('fase',n,c?'OK':'ERRO',m)};
for(const F of FASES)d(F.n,F.placas.every(p=>TOM[p[0]]&&TOM[p[1]]),'cores conhecidas');
for(const F of[F1,F2,F5])d(F.n,F.placas.every((p,i)=>p[0]!=p[1]&&p[1]==F.resp[i]),'palavra diferente da luz; resposta = luz: '+F.resp);
const v=F3.placas.filter(p=>p[0]==p[1]);d(3,v.length==1&&v[0][0]==F3.resp[0],'só uma igual: '+v);
d(4,F4.placas.filter(p=>p[1]=='VERDE').length==F4.resp,'luzes verdes '+F4.placas.filter(p=>p[1]=='VERDE').length+'; palavras VERDE '+F4.placas.filter(p=>p[0]=='VERDE').length);
d(5,F5.placas.every((p,i)=>new Set([...p,F5.mente[i]]).size==3),'a fala mente sempre, com uma terceira cor');
process.exit(ok?0:1)
