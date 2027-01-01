// node confere_gabarito.js : confere que a resposta sai da própria lista
const fs=require('fs');const{F3,F5,FASES,PS,E1,FIM}=new Function(fs.readFileSync(__dirname+'/ev.js','utf8')+';return{F3,F5,FASES,PS,E1,FIM}')();let ok=1;const d=(n,c,m)=>{ok&=!!c;console.log('fase',n,c?'OK':'ERRO',m)};
const k=['bico','alca','tampa'],ig=F3.bules.map((b,i)=>k.every(x=>b[x]==F3.sombra[x])?i+1:0).filter(Boolean);d(3,ig.length==1&&ig[0]==F3.resp,'bule igual à sombra: '+ig);
d(3,F3.bules.every((b,i)=>i+1==F3.resp||k.filter(x=>b[x]!=F3.sombra[x]).length==1),'cada errado muda só 1 detalhe');
const ant=FASES.slice(0,4).map(f=>f.n==3?'bule':f.resp);d(5,F5.resp.slice(0,4).every(x=>ant.includes(x)),'as 4 coisas já apareceram: '+F5.resp);
d(0,FASES.every((f,i)=>f.a<f.c&&Math.abs(f.c+3*PS-f.r)<.11&&f.r<f.b&&(i==4||f.b==FASES[i+1].a)),'tempos em ordem');process.exit(ok?0:1)
