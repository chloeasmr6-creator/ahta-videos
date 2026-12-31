/* LISTA ÚNICA de entradas e saídas: a animação e o conferidor usam esta mesma lista. [segundo em que cruza a porta, 'e' entra | 's' sai, por onde: -1 esquerda, 1 direita, 0 porta de cima, qual pinguim]. O pinguim 'EU' é o personagem fantasiado */
const FASES=[
{n:1,a:0,q:2.85,c:3.15,r:4.75,b:6.5,v:1.35,resp:3,ev:[[.8,'e',-1,0],[1.65,'e',1,1],[2.5,'e',-1,2]]},
{n:2,a:6.5,q:10.5,c:10.7,r:12.3,b:13.5,v:1.75,resp:2,ev:[[7.4,'e',-1,3],[7.95,'e',-1,4],[8.5,'s',1,3],[9.05,'e',-1,5],[9.55,'e',-1,6],[10.1,'s',1,4]]},
{n:3,a:13.5,q:18.1,c:18.3,r:19.9,b:21.1,v:1.8,resp:5,ev:[[14.7,'e',0,7],[15.1,'e',-1,1],[15.7,'e',0,8],[16.1,'s',1,1],[16.7,'e',-1,2],[17.1,'e',0,9],[17.7,'e',-1,0]]},
{n:4,a:21.1,q:25.9,c:26.0,r:27.6,b:28.8,v:1.9,resp:4,ev:[[22.3,'e',1,4],[22.8,'e',1,6],[23.3,'s',-1,4],[23.75,'e',1,8],[24.2,'e',1,3],[24.65,'s',-1,6],[25.1,'e',1,5],[25.6,'e',1,9]]},
{n:5,a:28.8,q:34.4,c:34.6,r:36.2,b:39.3,v:2.3,resp:7,ev:[[29.7,'e',-1,0],[29.95,'e',0,1],[30.3,'e',1,2],[30.65,'e',-1,3],[31.05,'s',1,0],[31.25,'e',0,4],[31.45,'e',-1,5],[32.0,'e',-1,'EU'],[32.45,'s',0,2],[32.7,'e',-1,6],[33.15,'s',1,3],[33.55,'e',-1,8],[33.8,'e',0,9]]}];
/* quem está dentro no segundo t */
const dentro=(F,t)=>{const L=[];for(const[h,d,,p]of F.ev){if(h>t)break;if(d=='e')L.push(p);else L.splice(L.indexOf(p),1)}return L};
