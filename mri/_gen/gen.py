import sys, json, os, numpy as np, nibabel as nib, cv2
from scipy import ndimage as ndi
sys.path.insert(0,'/tmp/mrigen'); from structs import S
R='/tmp/mri/'; OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/mriout/'
MID_Z, PONS_Z = float(os.environ.get('MIDZ','-12')), float(os.environ.get('PONSZ','-40'))
T=nib.load(R+'nilearn/datasets/data/mni_icbm152_t1_tal_nlin_sym_09a_converted.nii.gz'); A=T.affine; t=T.get_fdata()
sh=t.shape
ii,jj,kk=np.meshgrid(np.arange(sh[0]),np.arange(sh[1]),np.arange(sh[2]),indexing='ij')
W=np.stack([ii,jj,kk,np.ones_like(ii)],-1)@A.T  # world coords
def resample(img, vol=None, order=0):
    d=img.get_fdata() if vol is None else np.asarray(img.dataobj[...,vol]).astype(np.float32)
    inv=np.linalg.inv(img.affine); v=W@inv.T
    return ndi.map_coordinates(d,[v[...,0],v[...,1],v[...,2]],order=order,mode='constant',cval=0)
nm=resample(nib.load(R+'atlasreader/data/atlases/atlas_neuromorphometrics.nii.gz'))
ju_img=nib.load(R+'atlasreader/data/atlases/atlas_juelich.nii.gz')
X,Y,Z=W[...,0],W[...,1],W[...,2]
masks={}
for sid,(src,sided,*_) in S.items():
    m=np.zeros(sh,bool)
    for s in src:
        if s[0]=='nm': m|=(nm==s[1])
        elif s[0]=='ju': m|=(resample(ju_img,s[1],order=1)>=s[2])
        elif s[0]=='bs':
            b=(nm==35)
            if s[1]=='mid': m|=b&(Z>=MID_Z)
            elif s[1]=='pons': m|=b&(Z<MID_Z)&(Z>=PONS_Z)
            else: m|=b&(Z<PONS_Z)
    masks[sid]=m
# priority: smaller deep structures drawn later win for label placement only; masks independent.
# intensity window
br=t[t>0]; lo,hi=np.percentile(br,1),np.percentile(br,99.9)
def win(a):
    x=np.clip((a-lo)/(hi-lo),0,1)**0.9
    return (x*255).astype(np.uint8)
SC=2
planes={'ax':(2,range(-60,82,3)),'cor':(1,range(-102,72,3)),'sag':(0,range(-66,69,3))}
inv=np.linalg.inv(A)
def idx(axis,c):
    p=[0,0,0,1]; p[axis]=c; return int(round((inv@np.array(p,float))[axis]))
out={'S':{},'P':{}}
for sid,v in S.items(): out['S'][sid]={'en':v[2],'az':v[3],'ien':v[4],'iaz':v[5]}
os.makedirs(OUT,exist_ok=True)
best={}
def orient(a): return a[::-1,::-1].T
for pl,(axis,rng) in planes.items():
    os.makedirs(OUT+pl,exist_ok=True); slices=[]
    proj=orient((t>0).any(axis=axis))
    rr=np.where(proj.any(1))[0]; cc=np.where(proj.any(0))[0]
    r0,r1=max(rr[0]-6,0),min(rr[-1]+7,proj.shape[0]); c0,c1=max(cc[0]-6,0),min(cc[-1]+7,proj.shape[1])
    crop=lambda a: a[r0:r1,c0:c1]
    for c in rng:
        k=idx(axis,c)
        sl=[slice(None)]*3; sl[axis]=k; sl=tuple(sl)
        img=t[sl]
        im2=crop(orient(img))
        if (im2>0).sum()<400: continue
        g=win(im2); g=cv2.resize(g,(g.shape[1]*SC,g.shape[0]*SC),interpolation=cv2.INTER_CUBIC)
        fn=f"{pl}/{'m' if c<0 else 'p'}{abs(c):03d}.jpg"
        cv2.imwrite(OUT+fn,g,[cv2.IMWRITE_JPEG_QUALITY,84])
        labs=[]
        Xs=crop(orient(X[sl]))
        for sid,m in masks.items():
            mm=crop(orient(m[sl]))
            sided=S[sid][1]
            parts=[('L',mm&(Xs<0)),('R',mm&(Xs>0))] if sided and pl!='sag' else [('L' if sided and c<=-3 else 'R' if sided and c>=3 else '',mm)]
            for side,pm in parts:
                if pm.sum()<20: continue
                lab,n=ndi.label(pm)
                if n>1:
                    sizes=ndi.sum(pm,lab,range(1,n+1)); pm=lab==(1+int(np.argmax(sizes)))
                dt=ndi.distance_transform_edt(pm)
                y,x=np.unravel_index(np.argmax(dt),dt.shape)
                labs.append([sid,side,int(x*SC),int(y*SC),int(pm.sum())])
                key=(pl,sid)
                if pm.sum()>best.get(key,(0,0))[0]: best[key]=(int(pm.sum()),len(slices))
        slices.append({'c':c,'f':fn,'L':labs})
    out['P'][pl]={'w':im2.shape[1]*SC,'h':im2.shape[0]*SC,'r0':int(r0),'c0':int(c0),'s':slices}
for (pl,sid),(a,i) in best.items(): out['S'][sid].setdefault('best',{})[pl]=i
open(OUT+'data.js','w').write('window.AXON_MRI='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print({p:len(v['s']) for p,v in out['P'].items()}, os.path.getsize(OUT+'data.js'))
