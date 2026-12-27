import sys,wave,numpy as np
PJ=sys.argv[1];sys.path.insert(0,PJ);from kit import *;import cenas
sr=44100;N=int(sr*FIM);t=np.arange(N)/sr;rg=np.random.default_rng(3);m=np.zeros(N+sr*8);f=lambda n:440*2**((n-69)/12)
AC=[(48,55,60,64,67),(45,52,57,60,64),(41,53,57,60,65),(43,50,55,59,62)];bt=60/100;bar=bt*4
def add(b,at,x,g):
    i=int(at*sr)
    if 0<=i<len(b):x=x[:len(b)-i];b[i:i+len(x)]+=x*g
def nota(p,d,k,h=.25):
    q=np.arange(int(sr*d))/sr;return (np.sin(2*np.pi*f(p)*q)+h*np.sin(4*np.pi*f(p)*q)+h*.4*np.sin(6*np.pi*f(p)*q))*np.exp(-q*k)*np.minimum(1,q/.004)
ch=rg.standard_normal(int(sr*.05))*np.exp(-np.arange(int(sr*.05))/sr*90)
k=0;at=0
while at<FIM:
    A=AC[(k//2)%4]
    n=int((bar+.6)*sr);tt=np.arange(n)/sr;en=np.minimum(1,tt/.3)*np.minimum(1,(bar+.6-tt)/.6);add(m,at,sum(np.sin(2*np.pi*f(p)*tt) for p in A[1:])*en,.022)
    if k>=1:
        for j,p in enumerate([A[0],A[0],A[1],A[0]]):add(m,at+j*bt,nota(p-0,.45,6),.13)
        for j in range(8):
            if (j+k)%3!=2:add(m,at+j*bt/2,nota(A[[2,4,3,4,2,3,4,3][j]]+12,.4,9),.05)
        for j in range(4):add(m,at+j*bt+bt/2,ch,.05)
    at+=bar;k+=1
m=m[:N]*np.minimum(1,t/.8)*np.minimum(1,(FIM-t)/2.5);e=np.zeros(N)
def ru(d):
    x=rg.standard_normal(int(sr*d));K=np.fft.rfft(x);fr=np.fft.rfftfreq(len(x),1/sr);x=np.fft.irfft(K*np.exp(-((fr-800)/700)**2),len(x));return x/abs(x).max()
for c in CUT[1:-1]:x=ru(.85);add(e,c,x*np.sin(np.linspace(0,np.pi,len(x)))**2,.2)
q=np.arange(int(sr*.05))/sr;cq=(np.sin(2*np.pi*1900*q)+rg.standard_normal(len(q))*.5)*np.exp(-q*130)
for a in cenas.SONS.get('clique',[]):add(e,a,cq,.4)
for a in cenas.SONS.get('ding',[]):add(e,a,nota(84,1,5),.09);add(e,a+.08,nota(88,1,5),.08)
q=np.arange(int(sr*.16))/sr
for a in cenas.SONS.get('pop',[]):add(e,a,np.sin(2*np.pi*(300*q+1400*q*q))*np.exp(-q*22),.3)
q=np.arange(int(sr*.3))/sr
for a in cenas.SONS.get('nao',[]):add(e,a,np.sign(np.sin(2*np.pi*130*q))*np.exp(-q*11),.07)
def g(n,x):w=wave.open(PJ+"/"+n,'wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
g('musica.wav',m);g('efeitos.wav',e)
