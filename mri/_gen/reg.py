import ants, numpy as np, nibabel as nib, time
from scipy import ndimage as ndi
t0=time.time()
uni=ants.image_read('/tmp/sub/acq-mp2rage_T1w.nii.gz'); inv2=ants.image_read('/tmp/sub/inv-2_mp2rage.nii.gz')
i2=inv2.numpy(); thr=np.percentile(i2,60)*0.6
m=i2>thr; m=ndi.binary_closing(m,iterations=3); m=ndi.binary_fill_holes(m)
lab,n=ndi.label(m); sizes=ndi.sum(m,lab,range(1,n+1)); m=lab==(1+np.argmax(sizes)); m=ndi.binary_fill_holes(ndi.binary_dilation(m,iterations=2))
t1=uni.new_image_like(uni.numpy()*m); ants.image_write(t1,'/tmp/reg/t1_head.nii.gz')
mni=ants.image_read('/tmp/icbm/mni_icbm152_nlin_sym_09a/mni_icbm152_t1_tal_nlin_sym_09a.nii')
mnimask=ants.image_read('/tmp/icbm/mni_icbm152_nlin_sym_09a/mni_icbm152_t1_tal_nlin_sym_09a_mask.nii')
# brain-only registration for accuracy: first affine on heads, then SyN on brains
mnibrain=mni*mnimask
aff=ants.registration(fixed=t1,moving=mni,type_of_transform='Affine')
mask_s=ants.apply_transforms(fixed=t1,moving=mnimask,transformlist=aff['fwdtransforms'],interpolator='nearestNeighbor')
mask_s=mask_s.new_image_like(ndi.binary_dilation(mask_s.numpy()>0.5,iterations=3).astype(np.float32))
t1b=t1*mask_s
syn=ants.registration(fixed=t1b,moving=mnibrain,type_of_transform='SyN',initial_transform=aff['fwdtransforms'][0],verbose=False)
print('syn done',time.time()-t0)
import pickle; open('/tmp/reg/fwd.txt','w').write('\n'.join(syn['fwdtransforms']))
w=ants.apply_transforms(fixed=t1,moving=mni,transformlist=syn['fwdtransforms'])
ants.image_write(w,'/tmp/reg/mni_in_sub.nii.gz')
bm=ants.apply_transforms(fixed=t1,moving=mnimask,transformlist=syn['fwdtransforms'],interpolator='nearestNeighbor'); ants.image_write(bm,'/tmp/reg/brainmask.nii.gz')
# T2 and FLAIR rigid to T1
t2=ants.image_read('/tmp/sub/T2w.nii.gz')
r2=ants.registration(fixed=t1,moving=t2,type_of_transform='Rigid')
ants.image_write(ants.apply_transforms(fixed=t1,moving=t2,transformlist=r2['fwdtransforms'],interpolator='linear'),'/tmp/reg/t2.nii.gz')
fl=nib.load('/tmp/sub/acq-lowres_FLAIR.nii.gz'); fd=fl.get_fdata()
# upsample along z by repeating each 5mm slice (nearest in z), keep in-plane resolution 0.43mm -> downsample in-plane to ~0.86 to save time
fd2=np.repeat(fd[::2,::2,:],5,axis=2)
A=fl.affine.copy(); A[:,0]*=2; A[:,1]*=2; A[:,2]/=5.0
A[:3,3]=fl.affine[:3,3]+fl.affine[:3,0]*0.5+fl.affine[:3,1]*0.5 - fl.affine[:3,2]*0.4
nib.save(nib.Nifti1Image(fd2.astype(np.float32),A),'/tmp/reg/flair_up.nii.gz')
fu=ants.image_read('/tmp/reg/flair_up.nii.gz')
rf=ants.registration(fixed=t1,moving=fu,type_of_transform='Rigid')
ants.image_write(ants.apply_transforms(fixed=t1,moving=fu,transformlist=rf['fwdtransforms'],interpolator='linear'),'/tmp/reg/flair.nii.gz')
# CT template (Rorden) assumed MNI space: warp with MNI->subject
ct=ants.image_read('/home/claude/neurolabusc/clinical/scct.nii')
print('ct', ct.shape, ct.spacing, ct.origin)
ctw=ants.apply_transforms(fixed=t1,moving=ct,transformlist=syn['fwdtransforms'],interpolator='linear')
ants.image_write(ctw,'/tmp/reg/ct.nii.gz')
print('all done',time.time()-t0)
