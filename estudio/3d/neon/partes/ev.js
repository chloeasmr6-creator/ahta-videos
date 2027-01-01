/* LISTA ÚNICA do Desafio 7 (cor contra palavra): cenas, som e conferidor usam esta mesma lista.
 placas: [palavra escrita, cor da luz]. a início, c contagem (3 batidas de PS), r resposta, b fim */
const PS=.45;
const TOM={VERMELHO:'#ff1c2c',AZUL:'#3385ff',VERDE:'#16dc4a',AMARELO:'#ffd500',ROSA:'#ff55d2'};
const F1={n:1,a:0,c:2.15,r:3.5,b:4.75,placas:[['AZUL','VERMELHO']],resp:['VERMELHO']};
const F2={n:2,a:4.75,s:6.75,passo:1.75,mostra:1.15,b:12.0,placas:[['VERDE','AMARELO'],['AMARELO','AZUL'],['ROSA','VERDE']],resp:['AMARELO','AZUL','VERDE']};
const F3={n:3,a:12.0,c:15.05,r:16.4,b:17.7,placas:[['AZUL','VERDE'],['VERMELHO','AMARELO'],['VERDE','ROSA'],['AMARELO','AZUL'],['AZUL','VERMELHO'],['ROSA','ROSA'],['VERMELHO','AZUL'],['VERDE','AMARELO']],resp:['ROSA']};
const F4={n:4,a:17.7,s:18.5,f:22.9,c:22.95,r:24.3,b:26.3,placas:[['VERDE','AZUL'],['ROSA','VERDE'],['VERDE','VERMELHO'],['AZUL','AMARELO'],['VERDE','VERDE'],['VERDE','ROSA'],['AMARELO','VERDE'],['VERMELHO','AZUL'],['VERDE','AMARELO']],resp:3};
const F5={n:5,a:26.3,s:28.35,passo:1.1,r:32.95,pr:.72,b:36.0,placas:[['VERDE','VERMELHO'],['VERMELHO','AZUL'],['ROSA','AMARELO'],['AZUL','ROSA']],mente:['AZUL','AMARELO','VERDE','VERMELHO'],resp:['VERMELHO','AZUL','AMARELO','ROSA']};
const FASES=[F1,F2,F3,F4,F5],E1=37.9,FIM=40.9,AH=39.85;
