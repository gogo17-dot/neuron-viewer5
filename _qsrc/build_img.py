"""Picture questions for the practice bank: real specimens, MRI, histology and head CT.

Images already on the site are copied into media/q/ with a yellow arrow drawn on
them (cairo, antialiased). Writes brain-bee-image-questions.js (BB_IMG_QUESTIONS),
which _port_practice_bank.mjs folds into practice-data.js.
Run from the repo root: python3 _qsrc/build_img.py
"""
import hashlib, io, json, math, os, re, subprocess

import cairocffi as cairo
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "media", "q")
os.makedirs(OUT, exist_ok=True)


def load_window(path, var):
    js = (
        "global.window={};require(%r);process.stdout.write(JSON.stringify(window[%r]))"
        % (os.path.join(ROOT, path), var)
    )
    return json.loads(subprocess.check_output(["node", "-e", js]))


def h(s):
    return int(hashlib.md5(s.encode()).hexdigest(), 16)


def shuffle_choices(qid, correct, wrong):
    """Deterministic order: same question always shows the same order."""
    items = [correct] + wrong
    order = sorted(range(len(items)), key=lambda i: h(qid + ":" + str(i)))
    choices = [items[i] for i in order]
    return choices, order.index(0)


def pick_wrong(qid, pool, n=3):
    pool = sorted(pool, key=lambda x: h(qid + x["en"]))
    out, seen = [], set()
    for x in pool:
        k = x["en"].lower()
        if k in seen:
            continue
        seen.add(k)
        out.append(x)
        if len(out) == n:
            break
    return out


def draw_arrow(img, tip, tail, scale):
    """Yellow arrow with a dark outline, tip at `tip` (pixels of `img`)."""
    img = img.convert("RGB")
    w, h_ = img.size
    buf = io.BytesIO()
    img.save(buf, "PNG")
    buf.seek(0)
    surf = cairo.ImageSurface.create_from_png(buf)
    cr = cairo.Context(surf)
    tx, ty = tip
    sx, sy = tail
    ang = math.atan2(ty - sy, tx - sx)
    head = 14 * scale
    lw = 3.4 * scale
    bx, by = tx - head * math.cos(ang), ty - head * math.sin(ang)

    def path():
        cr.move_to(sx, sy)
        cr.line_to(bx, by)

    def head_path():
        cr.move_to(tx, ty)
        cr.line_to(bx + head * 0.55 * math.sin(ang), by - head * 0.55 * math.cos(ang))
        cr.line_to(bx - head * 0.55 * math.sin(ang), by + head * 0.55 * math.cos(ang))
        cr.close_path()

    cr.set_line_cap(cairo.LINE_CAP_ROUND)
    cr.set_line_join(cairo.LINE_JOIN_ROUND)
    # outline
    cr.set_source_rgb(0.05, 0.05, 0.05)
    cr.set_line_width(lw + 3 * scale)
    path()
    cr.stroke()
    head_path()
    cr.set_line_width(3 * scale)
    cr.stroke_preserve()
    cr.fill()
    # fill
    cr.set_source_rgb(1.0, 0.84, 0.0)
    cr.set_line_width(lw)
    path()
    cr.stroke()
    head_path()
    cr.fill()
    out = io.BytesIO()
    surf.write_to_png(out)
    out.seek(0)
    return Image.open(out).convert("RGB")


def arrow_image(src, x, y, name, gap=5, length=None, prefer=None):
    """Copy an image to media/q/<name>.jpg with an arrow pointing at (x, y)."""
    im = Image.open(os.path.join(ROOT, src)).convert("RGB")
    w, h_ = im.size
    scale = 2 if max(w, h_) < 400 else 1
    if scale != 1:
        im = im.resize((w * scale, h_ * scale), Image.LANCZOS)
    W, H = im.size
    X, Y = x * scale, y * scale
    L = 0.2 * min(W, H)
    # arrow comes from outside the centre, so it lies over the edge of the tissue
    if prefer:
        dx, dy = prefer
    else:
        dx, dy = X - W / 2, Y - H / 2
        if math.hypot(dx, dy) < 0.08 * min(W, H):
            dx, dy = 1, -1
    n = math.hypot(dx, dy) or 1
    dx, dy = dx / n, dy / n
    tip = (X + dx * gap * scale, Y + dy * gap * scale)
    tail = (tip[0] + dx * L, tip[1] + dy * L)
    # keep the tail inside the picture; flip if it would leave
    if not (8 < tail[0] < W - 8 and 8 < tail[1] < H - 8):
        for cand in [(-dx, -dy), (dy, -dx), (-dy, dx), (0.7, -0.7), (-0.7, -0.7), (0.7, 0.7), (-0.7, 0.7)]:
            t2 = (X + cand[0] * gap * scale, Y + cand[1] * gap * scale)
            tl = (t2[0] + cand[0] * L, t2[1] + cand[1] * L)
            if 8 < tl[0] < W - 8 and 8 < tl[1] < H - 8:
                tip, tail = t2, tl
                break
    out = draw_arrow(im, tip, tail, max(W, H) / 460)
    if out.size[0] > 680:
        out = out.resize((680, round(out.size[1] * 680 / out.size[0])), Image.LANCZOS)
    rel = "media/q/" + name + ".jpg"
    out.save(os.path.join(ROOT, rel), quality=78, optimize=False, progressive=True)
    return rel


def plain_image(src, name):
    im = Image.open(os.path.join(ROOT, src)).convert("RGB")
    if max(im.size) > 680:
        f = 680 / max(im.size)
        im = im.resize((round(im.size[0] * f), round(im.size[1] * f)), Image.LANCZOS)
    rel = "media/q/" + name + ".jpg"
    im.save(os.path.join(ROOT, rel), quality=78, progressive=True)
    return rel


Q = []


def add(qid, sub, tier, diff, prompt, correct, wrong, why, img, credit, see=None):
    choices, ans = shuffle_choices(qid, correct, wrong)
    q = {
        "id": qid,
        "topic": "images",
        "sub": sub,
        "tier": tier,
        "difficulty": diff,
        "q": prompt,
        "choices": [{"en": c["en"], "az": c["az"]} for c in choices],
        "answer": ans,
        "why": why,
        "image": {"src": img, "credit": credit},
    }
    if see:
        q["see"] = see
    Q.append(q)


# ---------------------------------------------------------------- specimens
SPEC = load_window("specimens/data.js", "SPEC")
SPEC_CREDIT = {
    "en": "Photo: John A. Beal, PhD, LSU Health Sciences Center Shreveport, CC BY 2.5",
    "az": "Foto: John A. Beal, PhD, LSU Health Sciences Center Shreveport, CC BY 2.5",
}
for s in SPEC:
    pins = s["p"]
    for i, p in enumerate(pins):
        qid = "img-spec-%s-%d" % (s["id"], i + 1)
        others = [o for j, o in enumerate(pins) if j != i and o["en"] != p["en"]]
        if len(others) < 3:
            continue
        img = arrow_image("specimens/img/" + s["img"], p["x"], p["y"], qid[4:])
        wrong = pick_wrong(qid, [{"en": o["en"], "az": o["az"]} for o in others])
        add(
            qid, "img-specimen", 1, 2,
            {
                "en": "Real human brain: %s. Which structure is the yellow arrow pointing to?" % s["t"]["en"].lower(),
                "az": "Real insan beyni: %s. Sarı ox hansı struktura işarə edir?" % s["t"]["az"].lower(),
            },
            {"en": p["en"], "az": p["az"]},
            wrong,
            {
                "en": "The arrow points to the %s. %s." % (p["en"][0].lower() + p["en"][1:] if not p["en"][:2].isupper() else p["en"], s["ori"]["en"]),
                "az": "Ox %s strukturunu göstərir. %s." % (p["az"] if p["az"][:2].isupper() else p["az"][0].lower() + p["az"][1:], s["ori"]["az"]),
            },
            img, SPEC_CREDIT,
            {"href": "specimens/", "en": "Study this specimen →", "az": "Bu preparata bax →"},
        )

# ---------------------------------------------------------------- MRI
MRI = load_window("mri/data.js", "AXON_MRI")
S, P = MRI["S"], MRI["P"]
PLANE = {
    "ax": {"en": "axial", "az": "aksial"},
    "cor": {"en": "coronal", "az": "koronal"},
    "sag": {"en": "sagittal", "az": "sagittal"},
}
MRI_CREDIT = {
    "en": "MRI: MPI-Leipzig Mind-Brain-Body dataset (OpenNeuro ds000221), CC0. Labels are automatic.",
    "az": "MRT: MPI-Leipzig Mind-Brain-Body verilənlər bazası (OpenNeuro ds000221), CC0. Etiketlər avtomatikdir.",
}
SEQ = ["t1", "t2", "t1"]
for n, (key, st) in enumerate(sorted(S.items())):
    best = st.get("best") or {}
    plane = None
    for pl in ([["ax", "cor", "sag"][n % 3]] + ["ax", "cor", "sag"]):
        if pl in best:
            plane = pl
            break
    if not plane:
        continue
    sl = P[plane]["s"][best[plane]]
    labs = [l for l in sl["L"] if l[0] == key]
    if not labs:
        continue
    lab = max(labs, key=lambda l: l[4])
    if lab[4] < 40:  # too small to point at reliably
        continue
    on_slice = sorted({l[0] for l in sl["L"] if l[0] != key and l[0] in S})
    if len(on_slice) < 3:
        on_slice = sorted(k for k in S if k != key)
    qid = "img-mri-" + key
    seq = SEQ[n % 3]
    img = arrow_image("mri/%s/%s/%03d.jpg" % (plane, seq, sl["k"]), lab[2], lab[3], qid[4:], gap=4)
    wrong = pick_wrong(qid, [{"en": S[k]["en"], "az": S[k]["az"]} for k in on_slice])
    side = {"L": {"en": "left ", "az": "sol "}, "R": {"en": "right ", "az": "sağ "}}.get(lab[1], {"en": "", "az": ""})
    add(
        qid, "img-mri", 2, 2,
        {
            "en": "Real MRI of a healthy volunteer (%s, %s slice). Which structure is the yellow arrow pointing to?" % (seq.upper(), PLANE[plane]["en"]),
            "az": "Sağlam könüllünün real MRT-si (%s, %s kəsik). Sarı ox hansı struktura işarə edir?" % (seq.upper(), PLANE[plane]["az"]),
        },
        {"en": st["en"], "az": st["az"]},
        wrong,
        {"en": "The arrow points to the %s%s. %s" % (side["en"], st["en"][0].lower() + st["en"][1:], st["ien"]),
         "az": "Ox %s%s strukturunu göstərir. %s" % (side["az"], st["az"][0].lower() + st["az"][1:], st["iaz"])},
        img, MRI_CREDIT,
        {"href": "mri/", "en": "Explore this MRI →", "az": "Bu MRT-yə bax →"},
    )

# ---------------------------------------------------------------- histology
HISTO = load_window("brain-bee-histology-data.js", "AXON_HISTO")
# skip photos with printed labels: they would give the answer away
slides = [s for s in HISTO["slides"] if s.get("photo") and "labelled" not in s["photo"]["note"]["en"]]
names = [{"en": s["name"]["en"], "az": s["name"]["az"]} for s in slides]
for s in slides:
    ph = s["photo"]
    qid = "img-histo-" + s["id"]
    img = plain_image(ph["file"], qid[4:])
    wrong = pick_wrong(qid, [x for x in names if x["en"] != s["name"]["en"]])
    lic = ph["license"]
    credit = {"en": "Micrograph: %s, %s (Wikimedia Commons)" % (ph["credit"], lic),
              "az": "Mikrofotoşəkil: %s, %s (Wikimedia Commons)" % (ph["credit"], lic)}
    add(
        qid, "img-histo", 2, 2,
        {"en": "Real micrograph. What does it show?", "az": "Real mikrofotoşəkil. Burada nə göstərilib?"},
        {"en": s["name"]["en"], "az": s["name"]["az"]},
        wrong,
        {"en": ph["note"]["en"].replace("Real micrograph: ", ""), "az": ph["note"]["az"].replace("Real mikrofotoşəkil: ", "")},
        img, credit,
        {"href": "histology/", "en": "Study this slide →", "az": "Bu preparata bax →"},
    )

# ---------------------------------------------------------------- head CT
CT = load_window("ct/data.js", "AXON_CT")
CTI = load_window("ct/img.js", "AXON_CT_IMG")
TYPES = CT["types"]
CT_CREDIT = {
    "en": "CT: CQ500 dataset (Chilamkurthy et al., Lancet 2018), qure.ai, CC BY-NC-SA 4.0",
    "az": "KT: CQ500 verilənlər bazası (Chilamkurthy və b., Lancet 2018), qure.ai, CC BY-NC-SA 4.0",
}
for c in CTI:
    cid, ty = c["id"], c["type"]
    qid = "img-ct-%d" % cid
    key = c["key"]
    src = "ct/c%d/s/%02d.jpg" % (cid, key)
    arrows = [a for a in c["arrows"] if a[0] == key] or c["arrows"]
    if arrows:
        a = arrows[0]
        if a[0] != key:
            src = "ct/c%d/s/%02d.jpg" % (cid, a[0])
        pref = None
        if len(a) >= 5:
            pref = (a[3] - a[1], a[4] - a[2])
        img = arrow_image(src, a[1], a[2], qid[4:], gap=6, prefer=pref)
        prompt = {"en": "Real head CT, brain window. What does the yellow arrow show?",
                  "az": "Real baş KT-si, beyin pəncərəsi. Sarı ox nəyi göstərir?"}
    else:
        img = plain_image(src, qid[4:])
        prompt = {"en": "Real head CT, brain window. What is the finding?",
                  "az": "Real baş KT-si, beyin pəncərəsi. Tapıntı nədir?"}
    correct = TYPES[ty]
    pool = [TYPES[k] for k in TYPES if k != ty and not (ty in ("iph", "ivh") and k in ("iph", "ivh"))]
    wrong = pick_wrong(qid, [{"en": x["en"], "az": x["az"]} for x in pool])
    cs = CT["cases"][str(cid)]
    why_en = cs["sum"]["en"] + (" " + cs["blood"]["en"] if cs.get("blood") else "")
    why_az = cs["sum"]["az"] + (" " + cs["blood"]["az"] if cs.get("blood") else "")
    add(
        qid, "img-ct", 3, 3, prompt,
        {"en": correct["en"], "az": correct["az"]}, wrong,
        {"en": why_en, "az": why_az}, img, CT_CREDIT,
        {"href": "ct/", "en": "Scroll the whole scan in the CT room →", "az": "Bütün skanı KT otağında vərəqlə →"},
    )

with open(os.path.join(ROOT, "brain-bee-image-questions.js"), "w", encoding="utf-8") as f:
    f.write(
        "/**\n * Picture questions: real brain specimens, MRI, histology and head CT.\n"
        " * Generated by _qsrc/build_img.py (images in media/q/). Folded into practice-data.js\n"
        " * by _port_practice_bank.mjs.\n */\nvar BB_IMG_QUESTIONS = "
    )
    json.dump(Q, f, ensure_ascii=False, indent=1)
    f.write(";\n")
by = {}
for q in Q:
    by[q["sub"]] = by.get(q["sub"], 0) + 1
print(len(Q), by)
