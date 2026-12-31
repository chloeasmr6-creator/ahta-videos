import json,subprocess
K=1/.92
subprocess.run('ffmpeg -y -loglevel error -i voz.wav -af atempo=0.92 voz_c.wav',shell=True,check=True)
t=json.load(open('tempos.json'));t['T']=[[c,f,round(a*K,3),round(b*K,3)] for c,f,a,b in t['T']];t['fim']*=K
json.dump(t,open('tempos_c.json','w'),ensure_ascii=False)
W=[[w,a*K,b*K,p,n] for w,a,b,p,n in json.load(open('palavras.json'))]
json.dump(W,open('../3d/ese_guerra/palavras.json','w'),ensure_ascii=False)
print(t['fim']);[print(i,x[0],x[2],x[3],x[1][:70]) for i,x in enumerate(t['T'])]
