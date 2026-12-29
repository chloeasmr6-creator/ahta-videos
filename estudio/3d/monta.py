# monta.py <projeto> <saida.mp4> [-v]
import sys,glob,subprocess,json,os
pj,sai=sys.argv[1:3];v='-v' in sys.argv;d=f"{pj}/seg{'v' if v else ''}"
L=sorted(glob.glob(d+'/[0-9]*.mp4'));
if v and (lambda t:t!=sorted(t))(json.load(open(pj+'/short.json'))['trechos']):  # trechos fora de ordem: a imagem segue a ordem dos trechos do short.json, como o som
    import re
    C=[(float(a),float(b)) for a,b in re.findall(r'(?:^|;)\s*(?:cena|fim)\(([\d.]+),([\d.]+)',open(pj+'/cenas.js').read(),re.M)];T0=json.load(open(pj+'/short.json'))['trechos']
    P=[(k,max(a,x),min(b,y)) for a,b in C for k,(x,y) in enumerate(T0) if min(b,y)-max(a,x)>.03]  # mesma conta do rende.py
    assert len(P)==len(L),(len(P),len(L))
    for q,f in zip(P,L):
        t=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout);assert abs(t-(q[2]-q[1]))<.08,(f,q,t)
    L=[f for _,f in sorted(zip(P,L))];print([os.path.basename(f)[:-4] for f in L])
open(d+'/l.txt','w').write(''.join(f"file '{os.path.basename(x)}'\n" for x in L));r=lambda *a:subprocess.run(['ffmpeg','-y','-loglevel','error',*a],check=True)
r('-f','concat','-i',d+'/l.txt','-c','copy',d+'/mudo_.mp4');dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',d+'/mudo_.mp4'],capture_output=True,text=True).stdout)
if v:
    cf=json.load(open(pj+'/short.json'));T=cf['trechos'];T=[[0,cf['ritmo'][-1][1]]] if cf.get('ritmo') else T;f=''.join(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.04,afade=t=out:st={b-a-.12}:d=0.12[a{i}];" for i,(a,b) in enumerate(T))+''.join(f'[a{i}]' for i in range(len(T)))+f"concat=n={len(T)}:v=0:a=1[a]"
    r('-i',pj+'/mix.wav','-filter_complex',f,'-map','[a]',pj+'/mixv.wav');au=pj+'/mixv.wav'
else: au=pj+'/mix.wav'
mb=os.path.getsize(d+'/mudo_.mp4')/1e6;cod=['-c:v','copy'] if mb<88 else ['-c:v','libx264','-profile:v','high','-preset','medium','-b:v',f'{int(84*8000/dur)}k','-maxrate','9000k','-bufsize','18000k','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709']
r('-i',d+'/mudo_.mp4','-i',au,*cod,'-c:a','aac','-b:a','192k','-t',str(dur),'-movflags','+faststart',sai);print(len(L),'cenas',dur,'s',round(mb),'MB ->',round(os.path.getsize(sai)/1e6),'MB')
