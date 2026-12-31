/* LISTA ÚNICA do Desafio 6: cenas, som e conferidor usam esta mesma lista.
 a início, ab mala aberta, f fecha, v volta a abrir, c contagem (3 batidas de PS), r resposta, b fim */
const PS=.45;
const F1={n:1,a:0,ab:0,f:2.3,v:2.75,c:3.3,r:4.7,b:5.8,antes:['bola','pato','camera'],depois:['bola',null,'camera'],resp:'pato'};
const F2={n:2,a:5.8,ab:6.05,f:8.4,v:8.9,c:9.95,r:11.35,b:13.05,antes:['cacto','urso','foguete','banana','relogio'],depois:['cacto','urso','foguete','telefone','relogio'],resp:['banana','telefone']};
const F3={n:3,a:13.05,ab:13.3,f:15.7,v:16.3,c:17.3,r:18.7,b:19.8,antes:['bota','xicara','chapeu','balde'],depois:['bota','xicara','chapeu','balde'],cores:{bota:['vermelha','#e8283a'],xicara:['laranja','#ff8a1f'],chapeu:['azul','#1f6bff'],balde:['verde','#2fc65a']},resp:['chapeu','azul']};
const F4={n:4,a:19.8,s:20.75,passo:.85,c:25.7,r:27.1,b:28.2,malas:[['laranja','#ff8a1f','peixe'],['roxa','#8a4be0','sorvete'],['verde','#22b85a','coroa'],['rosa','#ff5fa8','cacto']],resp:['coroa','verde']};
const F5={n:5,a:28.2,ab:28.45,f:30.6,q:31.0,c:33.1,r:34.5,p:35.5,b:37.2,antes:['sorvete','camera','peixe','foguete','bola','relogio','coroa','urso'],bichos:['gato','papagaio','macaco'],resp:'papagaio'};
const FASES=[F1,F2,F3,F4,F5],E1=39.15,FIM=42.5,AH=42.0;
