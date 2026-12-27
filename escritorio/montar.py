import base64
h=open('base.html').read()
for k,f in(('pix','depois_do_pix'),('energia','o_caminho_da_energia')):
    h=h.replace('@@%s@@'%k,'data:image/jpeg;base64,'+base64.b64encode(open(f+'.jpg','rb').read()).decode())
open('index.html','w').write(h)
