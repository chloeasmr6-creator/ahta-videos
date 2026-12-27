import sys,importlib.util,numpy as np,cv2
P=sys.argv[1];sys.path.insert(0,'/home/claude/estudio');sys.path.insert(0,P)
from kit import *;import cenas
def g(t):
    s,c=novo();quadro(c,t,cenas.F,getattr(cenas,'extra',None));return np.frombuffer(s.get_data(),np.uint8).reshape(H,W,4)[:,:,:3].copy()
if __name__=='__main__':
    im=[cv2.resize(g(eval(x)),(800,450),interpolation=cv2.INTER_AREA) for x in sys.argv[3:]]
    while len(im)%2:im.append(im[-1]*0)
    cv2.imwrite(sys.argv[2],np.vstack([np.hstack(im[i:i+2]) for i in range(0,len(im),2)]),[1,86])
