import pickle, numpy as np, cv2
from scipy import ndimage as ndi
res=pickle.load(open('res.pkl','rb'))
SZ=384
out={}
for n,sd in [(434,'R'),(379,'R'),(273,'R'),(80,'L')]:
    r=res[n]; K=r['n']
    M=np.stack([r['masks'][k] for k in range(K)])
    xs=np.arange(SZ)[None,None,:]
    M&= (xs<SZ*0.5) if sd=='R' else (xs>SZ*0.5)
    lab,nl=ndi.label(M,structure=np.ones((3,3,3)))
    sizes=ndi.sum(M,lab,range(1,nl+1)); big=np.argsort(sizes)[::-1][:3]
    print(n,[(int(b+1),int(sizes[b])) for b in big])
    L=lab==(big[0]+1)
    L=np.stack([ndi.binary_fill_holes(ndi.binary_closing(s,iterations=2)) for s in L])
    out[n]=L
pickle.dump(out,open('les.pkl','wb'))
# view
rows=[]
for n,L in out.items():
    per=L.sum((1,2)); ks=[k for k in np.argsort(per)[::-1][:4]]; ks.sort(); tiles=[]
    for k in ks:
        im=cv2.imread(f'/home/claude/repo/ct/c{n}/s/{k:02d}.jpg',0).astype(np.float32)
        hu=im/255*300-100; g=(np.clip((hu-0)/80,0,1)*255).astype(np.uint8); c=cv2.cvtColor(g,cv2.COLOR_GRAY2BGR)
        cs,_=cv2.findContours(L[k].astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE); cv2.drawContours(c,cs,-1,(0,0,255),1)
        c=cv2.resize(c,(300,300)); cv2.putText(c,f'{n}:{k} {per[k]}',(5,15),0,.45,(0,255,255),1); tiles.append(c)
    rows.append(np.hstack(tiles))
cv2.imwrite('les.png',np.vstack(rows))
