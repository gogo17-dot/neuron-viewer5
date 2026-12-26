import pydicom, glob, os, numpy as np
SER={379:'CT 5mm',386:'CT PRE CONTRAST 5MM STD',192:'CT PRE CONTRAST 5MM STD',273:'CT 5mm',211:'CT 5mm-3',196:'CT 5mm',99:'CT PRE CONTRAST 5MM STD',137:'CT PRE CONTRAST 5MM STD',155:'CT 5mm',378:'CT 5mm',427:'CT 2.55mm',80:'CT 5mm',181:'CT 5mm',434:'CT PRE CONTRAST 5MM STD'}
def load(n):
    d=[x for x in glob.glob(f'/tmp/cq/s{n}/**/',recursive=True) if x.rstrip('/').endswith(SER[n])][0]
    sl=[pydicom.dcmread(f) for f in glob.glob(d+'*.dcm')]
    sl.sort(key=lambda s: float(s.ImagePositionPatient[2]))
    vol=np.stack([s.pixel_array.astype(np.float32)*float(s.RescaleSlope)+float(s.RescaleIntercept) for s in sl])
    return vol, sl
