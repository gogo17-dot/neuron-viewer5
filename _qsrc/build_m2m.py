"""Macro to micro: specimen photo -> MRI slice -> micrograph for the same structure.
Writes media/m2m/*.jpg. Run from the repo root: python3 _qsrc/build_m2m.py
"""
import io, math, os, subprocess, json
import numpy as np, nibabel as nib
import cairocffi as cairo
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "media", "m2m")
SD = os.path.join(ROOT, "brain-scans", "scans-data")
YEL = (1.0, 0.84, 0.1)


def spec_pins():
    js = "global.window={};require(%r);process.stdout.write(JSON.stringify(window.SPEC))" % os.path.join(ROOT, "specimens/data.js")
    return {s["id"]: s for s in json.loads(subprocess.check_output(["node", "-e", js]))}


def to_surface(img):
    buf = io.BytesIO(); img.convert("RGB").save(buf, "PNG"); buf.seek(0)
    return cairo.ImageSurface.create_from_png(buf)


def from_surface(surf):
    buf = io.BytesIO(); surf.write_to_png(buf); buf.seek(0)
    return Image.open(buf).convert("RGB")


def arrow(cr, tip, tail, scale):
    tx, ty = tip; sx, sy = tail
    ang = math.atan2(ty - sy, tx - sx)
    head = 15 * scale; lw = 3.6 * scale
    bx, by = tx - head * math.cos(ang), ty - head * math.sin(ang)
    def shaft():
        cr.move_to(sx, sy); cr.line_to(bx, by)
    def hd():
        cr.move_to(tx, ty)
        cr.line_to(bx + head * 0.55 * math.sin(ang), by - head * 0.55 * math.cos(ang))
        cr.line_to(bx - head * 0.55 * math.sin(ang), by + head * 0.55 * math.cos(ang))
        cr.close_path()
    cr.set_line_cap(cairo.LINE_CAP_ROUND); cr.set_line_join(cairo.LINE_JOIN_ROUND)
    cr.set_source_rgb(0.05, 0.05, 0.05); cr.set_line_width(lw + 3 * scale); shaft(); cr.stroke(); hd(); cr.set_line_width(3 * scale); cr.stroke_preserve(); cr.fill()
    cr.set_source_rgb(*YEL); cr.set_line_width(lw); shaft(); cr.stroke(); hd(); cr.fill()


def tail_for(tip, w, h, length, prefer=None):
    """Point the arrow in from the side with the most room (or a given angle in degrees)."""
    x, y = tip
    if prefer is not None:
        a = math.radians(prefer)
        return (x + length * math.cos(a), y + length * math.sin(a))
    best, bd = None, -1
    for deg in range(0, 360, 15):
        a = math.radians(deg)
        sx, sy = x + length * math.cos(a), y + length * math.sin(a)
        if not (12 < sx < w - 12 and 12 < sy < h - 12):
            continue
        d = min(sx, w - sx, sy, h - sy)
        if d > bd:
            best, bd = (sx, sy), d
    return best or (x - length, y - length)


def specimen(sid, pin, out, crop=None, prefer=None, gap=6):
    s = SPEC[sid]
    p = s["p"][pin]
    img = Image.open(os.path.join(ROOT, "specimens", "img", s["img"])).convert("RGB")
    sx = img.width / s["w"]; sy = img.height / s["h"]
    x, y = p["x"] * sx, p["y"] * sy
    if crop:
        l, t, r, b = [int(v * sx if i % 2 == 0 else v * sy) for i, v in enumerate(crop)]
        img = img.crop((l, t, r, b)); x -= l; y -= t
    scale = max(1.0, 640 / img.width)
    img = img.resize((int(img.width * scale), int(img.height * scale)), Image.LANCZOS)
    x *= scale; y *= scale
    length = 0.16 * max(img.size)
    tail = tail_for((x, y), img.width, img.height, length, prefer)
    ang = math.atan2(y - tail[1], x - tail[0])
    tip = (x - gap * math.cos(ang), y - gap * math.sin(ang))
    surf = to_surface(img); cr = cairo.Context(surf)
    arrow(cr, tip, tail, img.width / 640)
    from_surface(surf).save(os.path.join(OUT, out), quality=86)
    return p["en"]


MNI = nib.load(os.path.join(SD, "mni152.nii.gz"))
T = MNI.get_fdata().astype(np.float32)


def atlas_mask(path, labels):
    im = nib.load(path)
    from nibabel.processing import resample_from_to
    raw = np.asarray(im.dataobj)
    if raw.dtype.kind == "V":  # RGB-style label files: read the first byte
        raw = ((raw["R"].astype(np.int32) + raw["G"] + raw["B"]) > 0).astype(np.int16)  # any coloured voxel
    im = nib.Nifti1Image(raw.astype(np.int16), im.affine)
    r = resample_from_to(im, (T.shape, MNI.affine), order=0)
    d = np.asarray(r.dataobj).astype(np.int32)
    return np.isin(d, labels)


def vox(mm):
    return np.round(np.linalg.inv(MNI.affine) @ np.r_[mm, 1])[:3].astype(int)


def mri(out, plane, mm, mask=None, tip_mm=None, crop_mm=None, prefer=None, up=4):
    """plane: 'ax' | 'cor' | 'sag'. mm: the slice position. crop_mm: (a0, a1, b0, b1) in-plane mm box."""
    v = vox(mm)
    if plane == "ax":
        sl = T[:, :, v[2]]; m = mask[:, :, v[2]] if mask is not None else None
        sl = sl.T[::-1]; m = m.T[::-1] if m is not None else None  # rows = anterior..posterior? -> superior view: x right->left handled below
        sl = sl[:, ::-1]; m = m[:, ::-1] if m is not None else None  # radiological: patient right on image left
        ij = lambda p: (T.shape[0] - 1 - vox(p)[0], T.shape[1] - 1 - vox(p)[1])
    elif plane == "cor":
        sl = T[:, v[1], :]; m = mask[:, v[1], :] if mask is not None else None
        sl = sl.T[::-1][:, ::-1]; m = m.T[::-1][:, ::-1] if m is not None else None
        ij = lambda p: (T.shape[0] - 1 - vox(p)[0], T.shape[2] - 1 - vox(p)[2])
    else:
        sl = T[v[0], :, :]; m = mask[v[0], :, :] if mask is not None else None
        sl = sl.T[::-1][:, ::-1]; m = m.T[::-1][:, ::-1] if m is not None else None  # anterior on the left
        ij = lambda p: (T.shape[1] - 1 - vox(p)[1], T.shape[2] - 1 - vox(p)[2])
    lo, hi = np.percentile(T[T > 0], [1, 99.6])
    g = np.clip((sl - lo) / (hi - lo) * 255, 0, 255).astype(np.uint8)
    img = Image.fromarray(g).convert("RGB")
    W, H = img.size
    box = (0, 0, W, H)
    if crop_mm:
        a, b = ij((crop_mm[0], crop_mm[1], crop_mm[2])), ij((crop_mm[3], crop_mm[4], crop_mm[5]))
        box = (min(a[0], b[0]), min(a[1], b[1]), max(a[0], b[0]), max(a[1], b[1]))
    up = max(up, int(math.ceil(600 / max(1, box[2] - box[0]))))
    img = img.crop(box).resize(((box[2] - box[0]) * up, (box[3] - box[1]) * up), Image.BICUBIC)
    surf = to_surface(img); cr = cairo.Context(surf)
    if m is not None:
        mm_ = m[box[1]:box[3], box[0]:box[2]]
        mm_ = ndimage.zoom(mm_.astype(np.float32), up, order=1) > 0.5
        edge = mm_ ^ ndimage.binary_erosion(mm_, iterations=2)
        ys, xs = np.nonzero(edge)
        cr.set_source_rgba(0.13, 0.9, 0.55, 0.95)
        for x, y in zip(xs, ys):
            cr.rectangle(x, y, 1, 1)
        cr.fill()
    if tip_mm is not None:
        p = ij(tip_mm); x, y = (p[0] - box[0]) * up, (p[1] - box[1]) * up
        tail = tail_for((x, y), img.width, img.height, 0.2 * max(img.size), prefer)
        ang = math.atan2(y - tail[1], x - tail[0])
        arrow(cr, (x - 8 * math.cos(ang), y - 8 * math.sin(ang)), tail, img.width / 640)
    from_surface(surf).save(os.path.join(OUT, out), quality=88)


SPEC = spec_pins()
if __name__ == "__main__":
    import sys
    os.makedirs(OUT, exist_ok=True)
    # specimens
    for sid, pin, out in [
        ("cerebellum-midsagittal", 5, "cerebellum-spec.jpg"),
        ("ventricle-lateral", 6, "hippocampus-spec.jpg"),
        ("ventricle-lateral", 1, "ventricle-spec.jpg"),
        ("brainstem-anterior", 1, "optic-spec.jpg"),
        ("coronal", 2, "midbrain-spec.jpg"),
    ]:
        print(out, specimen(sid, pin, out))
    jl = atlas_mask(os.path.join(SD, "Juelich31/JulichBrainAtlas31_LH.nii.gz"), [44, 120, 146, 172, 174]) | atlas_mask(os.path.join(SD, "Juelich31/JulichBrainAtlas31_RH.nii.gz"), [44, 120, 146, 172, 174])
    cb = atlas_mask(os.path.join(SD, "Cerebellum/atl-Anatom.nii.gz"), list(range(1, 35)))
    sn = atlas_mask(os.path.join(SD, "PD25/PD25-subcortical-1mm.nii.gz"), [3, 4])
    mri("cerebellum-mri.jpg", "sag", (2, 0, 0), cb, (2, -72, -26), (2, -10, -70, 2, -105, 15))
    mri("hippocampus-mri.jpg", "cor", (0, -22, 0), jl, (-28, -22, -14), (-70, -22, -45, 70, -22, 40))
    mri("midbrain-mri.jpg", "cor", (0, -17, 0), sn, (-10, -17, -10), (-40, -17, -35, 40, -17, 20), prefer=200)
    mri("ventricle-mri.jpg", "ax", (0, 0, 18), None, (-14, -10, 18), (-70, 75, 18, 70, -105, 18))
    mri("optic-mri.jpg", "cor", (0, 2, 0), None, (0, 2, -5), (-35, 2, -28, 35, 2, 22), prefer=-60)
