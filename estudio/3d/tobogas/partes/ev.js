/* LISTA ÚNICA do Desafio 9 (segue o caminho): cenas, som e conferidor usam esta mesma lista.
 a início, c contagem (3 batidas de PS), r resposta começa, s chegada, b fim. rows: a cada andar, o cano da coluna i vai para a coluna rows[k][i] (conta a partir de 0) */
const PS=.45;
const F1={n:1,a:0,c:1.45,r:2.85,s:3.65,b:4.8,N:3,ent:1,rows:[[1,0,2],[0,2,1],[1,0,2]],resp:3};
const F2={n:2,a:4.8,c:8.3,r:9.7,s:10.5,b:11.9,N:4,z:[2,1,0,3],ent:1,rows:[[2,0,3,1],[2,0,1,3],[2,3,0,1],[1,3,0,2]],pato:3,resp:1};
/* canos de água: rolha fecha o cano; balde furado não enche */
const F3={n:3,a:11.9,c:16.0,r:17.4,s:18.5,b:20.0,rolhas:[1,3],furado:4,resp:2};
const F4={n:4,a:20.0,c:24.0,r:25.4,s:25.9,b:27.3,N:5,ent:3,rows:[[2,3,0,1,4],[1,3,0,4,2],[0,3,1,4,2],[1,0,4,2,3],[2,0,3,1,4]],resp:4};
const F5={n:5,a:27.3,some:32.4,pula:33.45,c:35.9,r:37.3,s:38.4,b:39.8,N:4,ent0:2,ent:4,rows:[[1,0,3,2],[1,3,0,2],[2,0,3,1],[1,3,0,2]],resp:1};
const FASES=[F1,F2,F3,F4,F5],E1=41.6,SOBE=43.2,FIM=44.7,AH=43.95;
const desce=(rows,e)=>{const L=[e-1];for(const p of rows)L.push(p[L[L.length-1]]);return L}; /* colunas por onde o cano da entrada e passa */
