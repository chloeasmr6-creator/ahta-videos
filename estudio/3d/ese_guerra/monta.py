# junta as cenas pela ordem do NÚMERO (com mais de 100 cenas a ordem alfabética erra) e confere a duração de cada uma
import glob,os,re,subprocess
L=sorted(glob.glob('seg/[0-9]*.mp4'),key=lambda x:int(re.sub(r'\D','',os.path.basename(x)[:-4])))
C=[(float(a),float(b)) for a,b in re.findall(r'^ce\(([\d.]+),([\d.]+)',open('cenas.js').read(),re.M)];assert len(C)==len(L),(len(C),len(L))
s=0;pior=0
for (a,b),f in zip(C,L):
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout);s+=d;pior=max(pior,abs(s-b))
    if abs(d-(b-a))>.07:print('DURAÇÃO',f,d,b-a)
print(len(L),'cenas',s,'desvio máximo do som',round(pior,3))
open('seg/l.txt','w').write(''.join(f"file '{os.path.basename(x)}'\n" for x in L))
r=lambda *a:subprocess.run(['ffmpeg','-y','-loglevel','error',*a],check=True)
r('-f','concat','-i','seg/l.txt','-c','copy','seg/mudo.mp4')
r('-i','seg/mudo.mp4','-i','mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','/home/claude/ese/mundo-e-se-guerra.mp4')
