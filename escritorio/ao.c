#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct{float a[3],e1[3],e2[3],c[3];}Tri;typedef struct{float lo[3],hi[3];int l,n;}No;
static Tri*T;static No*N;static int nn=0;static int ax;
static int cmp(const void*a,const void*b){float d=((Tri*)a)->c[ax]-((Tri*)b)->c[ax];return d<0?-1:d>0;}
static int faz(int i,int n){int k=nn++;No*o=&N[k];for(int q=0;q<3;q++){o->lo[q]=1e9;o->hi[q]=-1e9;}float cl[3]={1e9,1e9,1e9},ch[3]={-1e9,-1e9,-1e9};
 for(int j=i;j<i+n;j++)for(int q=0;q<3;q++){float a=T[j].a[q],b=a+T[j].e1[q],c=a+T[j].e2[q];o->lo[q]=fminf(o->lo[q],fminf(a,fminf(b,c)));o->hi[q]=fmaxf(o->hi[q],fmaxf(a,fmaxf(b,c)));cl[q]=fminf(cl[q],T[j].c[q]);ch[q]=fmaxf(ch[q],T[j].c[q]);}
 if(n<=4){o->l=i;o->n=n;return k;}int x=0;for(int q=1;q<3;q++)if(ch[q]-cl[q]>ch[x]-cl[x])x=q;ax=x;qsort(T+i,n,sizeof(Tri),cmp);int m=n/2;faz(i,m);int r=faz(i+m,n-m);N[k].n=0;N[k].l=r;return k;}
static float raio(const float*o,const float*d,float tm){int st[64],s=0;st[s++]=0;float iv[3]={1/d[0],1/d[1],1/d[2]};float best=tm;
 while(s){int k=st[--s];No*b=&N[k];float t0=0,t1=best;for(int q=0;q<3;q++){float a=(b->lo[q]-o[q])*iv[q],c=(b->hi[q]-o[q])*iv[q];if(a>c){float z=a;a=c;c=z;}if(a>t0)t0=a;if(c<t1)t1=c;}if(t0>t1)continue;
  if(b->n){for(int j=b->l;j<b->l+b->n;j++){Tri*t=&T[j];float p[3]={d[1]*t->e2[2]-d[2]*t->e2[1],d[2]*t->e2[0]-d[0]*t->e2[2],d[0]*t->e2[1]-d[1]*t->e2[0]};float det=t->e1[0]*p[0]+t->e1[1]*p[1]+t->e1[2]*p[2];if(fabsf(det)<1e-9)continue;det=1/det;float w[3]={o[0]-t->a[0],o[1]-t->a[1],o[2]-t->a[2]};float u=(w[0]*p[0]+w[1]*p[1]+w[2]*p[2])*det;if(u<0||u>1)continue;float r[3]={w[1]*t->e1[2]-w[2]*t->e1[1],w[2]*t->e1[0]-w[0]*t->e1[2],w[0]*t->e1[1]-w[1]*t->e1[0]};float v=(d[0]*r[0]+d[1]*r[1]+d[2]*r[2])*det;if(v<0||u+v>1)continue;float h=(t->e2[0]*r[0]+t->e2[1]*r[1]+t->e2[2]*r[2])*det;if(h>1e-3&&h<best)best=h;}}
  else{st[s++]=k+1;st[s++]=b->l;}}
 return best;}
int main(int c,char**v){FILE*f=fopen(v[1],"rb");fseek(f,0,2);long z=ftell(f);rewind(f);int nt=z/36;float*b=malloc(z);fread(b,1,z,f);fclose(f);T=malloc(nt*sizeof(Tri));N=malloc((2*nt+8)*sizeof(No));
 for(int i=0;i<nt;i++)for(int q=0;q<3;q++){float*p=b+i*9;T[i].a[q]=p[q];T[i].e1[q]=p[3+q]-p[q];T[i].e2[q]=p[6+q]-p[q];T[i].c[q]=(p[q]+p[3+q]+p[6+q])/3;}faz(0,nt);
 f=fopen(v[2],"rb");fseek(f,0,2);z=ftell(f);rewind(f);int np=z/24;float*P=malloc(z);fread(P,1,z,f);fclose(f);unsigned char*O=malloc(np);int R=atoi(v[4]);float M=2.6;
 #pragma omp parallel for schedule(dynamic,512)
 for(int i=0;i<np;i++){float*p=P+i*6,*n=p+3,o[3]={p[0]+n[0]*.012,p[1]+n[1]*.012,p[2]+n[2]*.012};float t[3];if(fabsf(n[0])>.6){t[0]=0;t[1]=1;t[2]=0;}else{t[0]=1;t[1]=0;t[2]=0;}float bx[3]={n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]};float l=sqrtf(bx[0]*bx[0]+bx[1]*bx[1]+bx[2]*bx[2])+1e-9;for(int q=0;q<3;q++)bx[q]/=l;float by[3]={n[1]*bx[2]-n[2]*bx[1],n[2]*bx[0]-n[0]*bx[2],n[0]*bx[1]-n[1]*bx[0]};
  float s=0,g=fmodf(i*.61803f,1);for(int k=0;k<R;k++){float u=(k+.5f)/R,a=6.2831853f*fmodf(k*.61803399f+g,1),r=sqrtf(u),h=sqrtf(1-u),d[3];for(int q=0;q<3;q++)d[q]=bx[q]*r*cosf(a)+by[q]*r*sinf(a)+n[q]*h+1e-7f;float e=raio(o,d,M);s+=e>=M?1:powf(e/M,.7f);}O[i]=(unsigned char)(255*s/R);}
 f=fopen(v[3],"wb");fwrite(O,1,np,f);fclose(f);printf("%d tri %d pontos\n",nt,np);}
