import sys, json, os, numpy as np, nibabel as nib, cv2, ants
from scipy import ndimage as ndi
sys.path.insert(0,'/tmp/mrigen'); from structs import S
OUT=sys.argv[1]
R='/tmp/mri/'
MID_Z, PONS_Z = -12.0, -40.0
# ---- labels in MNI grid ----
T=nib.load('/tmp/icbm/mni_icbm152_nlin_sym_09a/mni_icbm152_t1_tal_nlin_sym_09a.nii'); A=T.affine; sh=T.shape
ii,jj,kk=np.meshgrid(np.arange(sh[0]),np.arange(sh[1]),np.arange(sh[2]),indexing='ij')
W=np.stack([ii,jj,kk,np.ones_like(ii)],-1)@A.T
def resample(img, vol=None, order=0):
    d=img.get_fdata() if vol is None else np.asarray(img.dataobj[...,vol]).astype(np.float32)
    v=W@np.linalg.inv(img.affine).T
    return ndi.map_coordinates(d,[v[...,0],v[...,1],v[...,2]],order=order,mode='constant',cval=0)
nm=resample(nib.load(R+'atlasreader/data/atlases/atlas_neuromorphometrics.nii.gz'))
ju=nib.load(R+'atlasreader/data/atlases/atlas_juelich.nii.gz')
X,Z=W[...,0],W[...,2]
L=np.zeros(sh,np.int16); keys=[]
# order: big cortical first, then deep, so deep structures overwrite overlaps
order=sorted(S.keys(), key=lambda k: 0 if S[k][0][0][0]=='nm' and k not in ('latv','v3','v4','thal','caud','put','gp','nacc','hip','amy','cbl','verm','chiasm') else 1)
for sid in order:
    src,sided=S[sid][0],S[sid][1]
    m=np.zeros(sh,bool)
    for s in src:
        if s[0]=='nm': m|=(nm==s[1])
        elif s[0]=='ju': m|=(resample(ju,s[1],order=1)>=s[2])
        else:
            b=(nm==35); m|= b&(Z>=MID_Z) if s[1]=='mid' else (b&(Z<MID_Z)&(Z>=PONS_Z) if s[1]=='pons' else b&(Z<PONS_Z))
    for side,sm in ([('L',X<0),('R',X>=0)] if sided else [('',np.ones(sh,bool))]):
        keys.append((sid,side)); L[m&sm]=len(keys)
nib.save(nib.Nifti1Image(L,A),'/tmp/reg/labels_mni.nii.gz')
t1=ants.image_read('/tmp/reg/t1_head.nii.gz')
fwd=open('/tmp/reg/fwd.txt').read().split('\n')
Ls=ants.apply_transforms(fixed=t1,moving=ants.image_read('/tmp/reg/labels_mni.nii.gz'),transformlist=fwd,interpolator='genericLabel').numpy().astype(np.int16)
bm=ants.image_read('/tmp/reg/brainmask.nii.gz')
# tissue segmentation of the subject brain (3 classes) to keep cortical labels in grey matter
seg=ants.atropos(a=t1*bm, x=bm, i='kmeans[3]', m='[0.2,1x1x1]', c='[3,0]')['segmentation'].numpy()
gm=seg==2
CORT=set(k for k in S if S[k][0][0][0]=='nm' and k not in ('latv','v3','v4','thal','caud','put','gp','nacc','hip','amy','cbl','verm','chiasm'))
for n,(sid,side) in enumerate(keys,1):
    if sid in CORT:
        m=Ls==n; m2=m&gm
        if m2.sum()>0.3*m.sum(): Ls[m&~gm]=0
np.save('/tmp/reg/Ls.npy',Ls)
# ---- images ----
uni=nib.load('/tmp/reg/t1_head.nii.gz').get_fdata(); inv2=ants.image_read('/tmp/sub/inv-2_mp2rage.nii.gz').numpy()
p=np.percentile(inv2,99); wgt=np.clip(inv2/(0.28*p),0,1)**2
t1v=uni*wgt
t2v=nib.load('/tmp/reg/t2.nii.gz').get_fdata(); flv=nib.load('/tmp/reg/flair.nii.gz').get_fdata()
brain=bm.numpy()>0
def wl(v):
    b=v[brain]; lo,hi=np.percentile(b,0.5),np.percentile(b,99.7); return lambda a:(255*np.clip((a-lo)/(hi-lo),0,1)**0.95).astype(np.uint8)
WIN={'t1':wl(t1v),'t2':wl(t2v),'flair':wl(flv)}
VOL={'t1':t1v,'t2':t2v,'flair':flv}
sh=t1v.shape; SC=2
head=(wgt>0.2); head=ndi.binary_opening(head,iterations=2)
zmin=np.where(brain.any((0,1)))[0][0]-12
head[:,:,:max(zmin,0)]=False
def orient(a): return a[::-1,::-1].T
planes={'ax':2,'cor':1,'sag':0}
out={'S':{},'P':{},'dims':[int(x) for x in sh],'subject':'sub-010015'}
for sid,v in S.items(): out['S'][sid]={'en':v[2],'az':v[3],'ien':v[4],'iaz':v[5]}
best={}
for pl,axis in planes.items():
    proj=orient(head.any(axis=axis)); rr=np.where(proj.any(1))[0]; cc=np.where(proj.any(0))[0]
    r0,r1,c0,c1=max(rr[0]-4,0),min(rr[-1]+5,proj.shape[0]),max(cc[0]-4,0),min(cc[-1]+5,proj.shape[1])
    bidx=np.where(brain.any(axis=tuple(a for a in range(3) if a!=axis)))[0]
    area=brain.sum(axis=tuple(a for a in range(3) if a!=axis)); amax=area.max()
    ok=np.where(area>=0.12*amax)[0]
    ks=list(range(ok[0]+1,ok[-1],3))
    seqs=['t1','t2']+(['flair'] if pl=='ax' else [])
    for sq in seqs: os.makedirs(f'{OUT}{pl}/{sq}',exist_ok=True)
    slices=[]
    for k in ks:
        sl=[slice(None)]*3; sl[axis]=k; sl=tuple(sl)
        for sq in seqs:
            im=orient(VOL[sq][sl]*head[sl])[r0:r1,c0:c1]
            g=WIN[sq](im); g=cv2.resize(g,(g.shape[1]*SC,g.shape[0]*SC),interpolation=cv2.INTER_CUBIC)
            cv2.imwrite(f'{OUT}{pl}/{sq}/{k:03d}.jpg',g,[cv2.IMWRITE_JPEG_QUALITY,82])
        lab2=orient(Ls[sl])[r0:r1,c0:c1]; labs=[]
        for n in np.unique(lab2):
            if n==0: continue
            sid,side=keys[n-1]
            if pl=='sag' and side=='' : pass
            pm=lab2==n
            if pm.sum()<20: continue
            cl,nc=ndi.label(pm)
            if nc>1: sz=ndi.sum(pm,cl,range(1,nc+1)); pm=cl==(1+int(np.argmax(sz)))
            dt=ndi.distance_transform_edt(pm); y,x=np.unravel_index(np.argmax(dt),dt.shape)
            labs.append([sid,side,int(x*SC),int(y*SC),int(pm.sum())])
            if pm.sum()>best.get((pl,sid),(0,0))[0]: best[(pl,sid)]=(int(pm.sum()),len(slices))
        slices.append({'k':int(k),'L':labs})
    out['P'][pl]={'w':int((c1-c0)*SC),'h':int((r1-r0)*SC),'r0':int(r0),'c0':int(c0),'seq':seqs,'s':slices}
for (pl,sid),(a,i) in best.items(): out['S'][sid].setdefault('best',{})[pl]=i
open(OUT+'data.js','w').write('window.AXON_MRI='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print({p:(len(v['s']),v['w'],v['h']) for p,v in out['P'].items()}, os.path.getsize(OUT+'data.js'))
