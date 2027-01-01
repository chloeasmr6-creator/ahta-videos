/* LISTA ÚNICA do Desafio 8 (adivinha pela sombra): cenas, som e conferidor usam esta mesma lista.
 a início, c contagem (3 batidas de PS), r resposta, b fim. A sombra é sempre o próprio objeto achatado no lençol. */
const PS=.45;
const F1={n:1,a:0,c:1.45,r:2.85,b:4.4,resp:'cacto'};
const F2={n:2,a:4.4,g0:5.0,g1:9.4,c:8.1,r:9.5,b:11.3,resp:'violao'};
/* bules: bico curvo/reto, alca lado/alto, tampa bola/ponta, corpo redondo/cone */
const F3={n:3,a:11.3,c:15.9,r:17.3,b:19.0,bules:[{bico:'curvo',alca:'alto',tampa:'bola',cor:'#ff5a4a'},{bico:'curvo',alca:'lado',tampa:'bola',cor:'#2f9dff'},{bico:'reto',alca:'lado',tampa:'bola',cor:'#ffc21e'},{bico:'curvo',alca:'lado',tampa:'ponta',cor:'#3fd07a'}],sombra:{bico:'curvo',alca:'lado',tampa:'bola'},resp:2};
const F4={n:4,a:19.0,c:23.6,r:25.0,b:27.0,resp:'dinossauro'};
const F5={n:5,a:27.0,c:32.55,r:33.95,b:38.7,nomes:[34.0,34.8,35.6,36.3,37.35],resp:['cacto','violao','bule','dinossauro','ele']};
const FASES=[F1,F2,F3,F4,F5],E1=40.6,FIM=43.9,AH=42.95;
