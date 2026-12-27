"""short.py <projeto> <video_longo.mp4> <frase_ini> <frase_fim> <saida.mp4> "TITULO|LINHA 2" ["#cor"]
Corta um trecho do video longo e monta na vertical 1080x1920 (titulo + cena + legenda grande + marca)."""
import sys,subprocess
PJ,LONGO,A,B,SAI,TIT=sys.argv[1:7];COR=sys.argv[7] if len(sys.argv)>7 else '#E8432A'
sys.path.insert(0,PJ);from kit import *;import cenas
A=int(A);B=int(B);t0=S[A]-.15;t1=E_[B]+.9;VW,VH=1080,1920;L=TIT.split('|');cor=hexc(COR)
i=ORD.index(T[A][0])
if INI[T[A][0]]==S[A]:CUT[i]=-99  # comeca direto na cena, sem sobra da anterior
def tam(c,tx,mx,mz):
    c.select_font_face(BLACK);c.set_font_size(100);return min(mz,100*mx/c.text_extents(tx)[4])
def leg(c,t):
    for a,b,g in CH:
        if a<=t<b:break
    else:return
    c.select_font_face(BLACK);c.set_font_size(92);sp=30;lin=[[]];larg=0
    for w in g:
        l=c.text_extents(w[0])[4]
        if larg+l>960 and lin[-1]:lin.append([]);larg=0
        lin[-1].append((w,l));larg+=l+sp
    at=max([k for k,w in enumerate(g) if t>=w[1]-.04] or [0]);k=0;y=[1390,1345,1305][min(len(lin),3)-1]
    for ln in lin:
        x=540-(sum(l for w,l in ln)+sp*(len(ln)-1))/2
        for w,l in ln:
            z=1+.1*(1-P(t,w[1]+.05,.2)) if k==at else 1;c.save();c.translate(x+l/2,y-32);c.scale(z,z);c.translate(-l/2,32);c.select_font_face(BLACK);c.set_font_size(92);c.set_line_join(C.LINE_JOIN_ROUND);c.new_path();c.move_to(0,0);c.text_path(w[0]);c.set_source_rgb(*OUT);c.set_line_width(24);c.stroke_preserve();c.set_source_rgb(*(AMB if k==at else WHITE));c.fill();c.restore();x+=l+sp;k+=1
        y+=112 if len(lin)<3 else 100
def q(c,t):
    rect(c,0,0,VW,VH,cor);raios(c,540,860,1700,mix(cor,WHITE,.1),24,t*.04)
    y=330
    for i,l in enumerate(L):
        c.set_font_size(10);z=tam(c,l,960,150);y+=z*.95;forte(c,l,540,y,z,WHITE if i<len(L)-1 else hexc('#FFC42E'),30,'c')
    rect(c,18,626,1044,604,OUT,1,40);c.save();c.translate(32,640);c.scale(1016/1920,1016/1920);c.rectangle(0,0,W,1085);c.clip();quadro(c,t,cenas.F,None,False);c.restore()
    leg(c,t);marca(c,540,1665,.42);rect(c,0,1905,VW*cl((t-t0)/(t1-t0)),15,hexc('#FFC42E'))
if __name__=='__main__':
    if SAI.endswith('.png'):
        s,c=surf(VW,VH);q(c,(t0+t1)/2);s.write_to_png(SAI);raise SystemExit
    n=int((t1-t0)*30);p=subprocess.Popen(f'ffmpeg -y -loglevel error -f rawvideo -pix_fmt bgr0 -s 1080x1920 -r 30 -i - -ss {t0} -t {n/30} -i {LONGO} -map 0:v -map 1:a -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -af afade=t=out:st={n/30-0.4:.3f}:d=0.4 -c:v libx264 -crf 19 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -movflags +faststart {SAI}'.split(),stdin=subprocess.PIPE)
    for i in range(n):s,c=surf(VW,VH);q(c,t0+i/30);p.stdin.write(s.get_data())
    p.stdin.close();print(p.wait(),n/30,'s')
