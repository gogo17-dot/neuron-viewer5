import sys, json, os; sys.path.insert(0,'/tmp/cq'); from load import load
import numpy as np, cv2
from scipy import ndimage as ndi
OUT='/home/claude/repo/ct'; SZ=384
CASES=[99,434,379,378,273,80]
side={434:'R',379:'R',273:'R',80:'L'}
res={}
for n in CASES:
    v,sl=load(n)
    head=v>-300
    area=np.array([ndi.binary_fill_holes(h).sum() for h in head])
    keep=[i for i in range(len(v)) if area[i]>=0.30*area.max()]
    # also drop lowest neck slices: require skull-enclosed brain (any pixels 0..80 inside bone ring) - simple: start from first slice >=0.3
    i0,i1=keep[0],keep[-1]
    U=np.zeros(v.shape[1:],bool)
    for i in range(i0,i1+1): U|=ndi.binary_opening(head[i],iterations=3)
    ys,xs=np.where(U); cy,cx=(ys.min()+ys.max())/2,(xs.min()+xs.max())/2
    half=max(ys.max()-ys.min(),xs.max()-xs.min())/2+6
    y0,x0=int(cy-half),int(cx-half); S=int(2*half)
    pad=lambda a,fill: np.pad(a,S,constant_values=fill)[y0+S:y0+2*S,x0+S:x0+2*S]
    os.makedirs(f'{OUT}/c{n}/s',exist_ok=True); os.makedirs(f'{OUT}/c{n}/b',exist_ok=True)
    masks={}
    for k,i in enumerate(range(i0,i1+1)):
        a=pad(v[i],-1024); a=cv2.resize(a,(SZ,SZ),interpolation=cv2.INTER_AREA)
        soft=np.clip((a+100)/300*255,0,255).astype(np.uint8)   # -100..200 HU
        bone=np.clip((a+200)/2000*255,0,255).astype(np.uint8)  # -200..1800 HU
        cv2.imwrite(f'{OUT}/c{n}/s/{k:02d}.jpg',soft,[cv2.IMWRITE_JPEG_QUALITY,88])
        cv2.imwrite(f'{OUT}/c{n}/b/{k:02d}.jpg',bone,[cv2.IMWRITE_JPEG_QUALITY,80])
        # bleed mask
        b=ndi.binary_dilation(a>150,iterations=3); inside=ndi.binary_fill_holes(a>150)&~b
        bl=ndi.binary_opening((a>52)&(a<95)&inside,iterations=1)
        masks[k]=bl
    res[n]=dict(n=i1-i0+1,px=float(sl[0].PixelSpacing[0])*S/SZ,masks=masks)
np.save('/tmp/cq/gen/res.npy',{n:{'n':r['n'],'px':r['px']} for n,r in res.items()},allow_pickle=True)
import pickle; pickle.dump(res,open('/tmp/cq/gen/res.pkl','wb'))
for n,r in res.items(): print(n,r['n'],round(r['px'],3))
