# partes_voz.py <gravação.wav>: acha cada frase (por silêncio) e escreve o que foi dito
import sys,os,wave,numpy as np
f=os.path.abspath(sys.argv[1]);os.chdir('/home/claude/voz');import sherpa_onnx as s
d='sherpa-onnx-whisper-small/small-';rec=s.OfflineRecognizer.from_whisper(d+'encoder.int8.onnx',d+'decoder.int8.onnx',d+'tokens.txt',language='pt',num_threads=2)
w=wave.open(f);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype('f4')/32768;print(sr,len(x)/sr)
h=sr//100;q=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)])<.012;seg=[];st=None;run=0
for k,z in enumerate(q):
    if z:
        run+=1
        if st is not None and run==18:seg.append([st/100,(k-17)/100]);st=None
    else:
        if st is None:st=k
        run=0
if st is not None:seg.append([st/100,len(q)/100])
for a,b in seg:
    if b-a<.06:continue
    t=rec.create_stream();
    try:t.set_option('max_tokens_per_second','20')
    except Exception as e:pass
    t.accept_waveform(sr,x[int(max(0,a-.08)*sr):int((b+.12)*sr)]);rec.decode_stream(t);print(a,b,t.result.text)
