import random, math, html
OUT='/home/claude/repo/histology/'
INK='#0b0f14'
def esc(s): return html.escape(s, quote=False)

class Slide:
    def __init__(self, sid, bg0, bg1, tex, seed):
        self.id=sid; self.parts=[]; self.labels=[]; self.rnd=random.Random(seed)
        self.bg=(bg0,bg1); self.tex=tex
    def add(self, s): self.parts.append(s)
    def speckles(self, n=180, color=None, w=(3,6), op=.45):
        r=self.rnd; color=color or self.tex
        for k in range(3):
            d=''.join(f'M{r.randint(0,400)} {r.randint(0,400)}l{r.uniform(-1.5,1.5):.1f} {r.uniform(-.6,.6):.1f}' for _ in range(n//3))
            self.add(f'<path d="{d}" stroke="{color}" stroke-width="{r.uniform(*w):.1f}" stroke-linecap="round" fill="none" opacity="{op}"/>')
    def label(self, en, az, ax, ay, lx, ly):
        self.labels.append((en,az,ax,ay,lx,ly))
    def svg(self, lang):
        i=self.id; b0,b1=self.bg
        s=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img"><defs><clipPath id="c-{i}"><circle cx="200" cy="200" r="192"/></clipPath><radialGradient id="g-{i}" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="{b0}"/><stop offset="1" stop-color="{b1}"/></radialGradient></defs><g clip-path="url(#c-{i})"><rect width="400" height="400" fill="url(#g-{i})"/>']
        s+=self.parts
        if lang:
            placed=[]
            for en,az,ax,ay,lx,ly in self.labels:
                t=en if lang=='en' else az
                hw=len(t)*4.4+5
                def fit(lx,ly):
                    yy=ly-6 if ly<ay else ly+14
                    ext=max(abs(yy-12-200),abs(yy+3-200))
                    span=(186**2-ext**2)**.5-hw if ext<186 else -1
                    return yy,span
                best=None
                for step in range(0,30):
                    for sgn in ([0] if step==0 else [1,-1]):
                        tly=ly+sgn*step*9
                        yy,span=fit(lx,tly)
                        if span<0: continue
                        tlx=max(200-span,min(200+span,lx))
                        box=(tlx-hw,yy-13,tlx+hw,yy+4)
                        if all(box[2]<q[0] or box[0]>q[2] or box[3]<q[1] or box[1]>q[3] for q in placed):
                            best=(tlx,tly,yy,box); break
                    if best: break
                tlx,tly,yy,box=best; placed.append(box)
                s.append(f'<line x1="{ax}" y1="{ay}" x2="{round(tlx)}" y2="{tly}" stroke="#ffffff" stroke-width="3.2"/><line x1="{ax}" y1="{ay}" x2="{round(tlx)}" y2="{tly}" stroke="{INK}" stroke-width="1.4"/><circle cx="{ax}" cy="{ay}" r="3" fill="{INK}" stroke="#fff" stroke-width="1"/>')
                s.append(f'<text x="{round(tlx)}" y="{yy}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="15" font-weight="700" fill="{INK}" stroke="#ffffff" stroke-width="4" paint-order="stroke">{esc(t)}</text>')
        s.append('</g></svg>')
        return ''.join(s)
    def write(self):
        open(OUT+self.id+'.svg','w').write(self.svg('en'))
        open(OUT+self.id+'-az.svg','w').write(self.svg('az'))
        open(OUT+self.id+'-q.svg','w').write(self.svg(None))

def blob(cx,cy,r,rnd,n=14,j=.12):
    pts=[]
    for k in range(n):
        a=2*math.pi*k/n; rr=r*(1+rnd.uniform(-j,j))
        pts.append((cx+rr*math.cos(a), cy+rr*math.sin(a)))
    d=f'M{pts[0][0]:.1f} {pts[0][1]:.1f}'
    for k in range(n):
        p0=pts[k]; p1=pts[(k+1)%n]; m=((p0[0]+p1[0])/2,(p0[1]+p1[1])/2)
        d+=f' Q{p0[0]:.1f} {p0[1]:.1f} {m[0]:.1f} {m[1]:.1f}'
    return d+' Z'

# 1 DRG (H&E)
s=Slide('drg','#f7e3ea','#eecdd8','#c9748e',11); r=s.rnd
s.speckles(150)
for y in range(-20,420,26):
    s.add(f'<path d="M-10 {y} C120 {y+r.randint(-14,14)} 260 {y+r.randint(-14,14)} 410 {y+r.randint(-10,10)}" stroke="#e3a3b6" stroke-width="5" fill="none" opacity=".55"/>')
cells=[(110,120,34),(250,95,30),(330,190,28),(190,215,36),(90,265,30),(265,300,33),(160,340,26)]
for cx,cy,rad in cells:
    for k in range(14):
        a=2*math.pi*k/14+r.uniform(-.1,.1); rr=rad+7
        s.add(f'<ellipse cx="{cx+rr*math.cos(a):.1f}" cy="{cy+rr*math.sin(a):.1f}" rx="4.2" ry="3.2" transform="rotate({math.degrees(a):.0f} {cx+rr*math.cos(a):.1f} {cy+rr*math.sin(a):.1f})" fill="#4b2a7b"/>')
    s.add(f'<path d="{blob(cx,cy,rad,r)}" fill="#e7a0b4" stroke="#c97b92" stroke-width="1.5"/>')
    s.add(f'<circle cx="{cx+r.uniform(-3,3):.1f}" cy="{cy+r.uniform(-3,3):.1f}" r="{rad*.33:.1f}" fill="#f4dce4" stroke="#8d5a9e" stroke-width="1.5"/>')
    s.add(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="3.6" fill="#4b2a7b"/>')
s.label('Pseudounipolar neuron','Psevdounipolyar neyron',190,240,200,305)
s.label('Satellite cells','Satellit hüceyrələr',283,88,285,140)
s.label('Nucleolus','Nüvəcik',110,120,170,70)
s.label('Nerve fibres','Sinir lifləri',40,190,95,165)
s.write()

# 2 Peripheral nerve, cross-section (osmium myelin stain)
s=Slide('peripheral-nerve','#f1ece2','#e4dccb','#b9a98a',12); r=s.rnd
s.speckles(120)
for k in range(10):
    s.add(f'<path d="M{r.randint(0,400)} {r.randint(0,400)} q{r.randint(-60,60)} {r.randint(-30,30)} {r.randint(-90,90)} {r.randint(-40,40)}" stroke="#cbb994" stroke-width="3" fill="none" opacity=".7"/>')
s.add('<ellipse cx="320" cy="330" rx="22" ry="16" fill="#f6efe2" stroke="#b6553d" stroke-width="5"/><circle cx="316" cy="328" r="4" fill="#c8453f"/><circle cx="324" cy="333" r="4" fill="#c8453f"/>')
fasc=[(150,150,92),(285,170,62),(190,300,62)]
for cx,cy,R in fasc:
    s.add(f'<circle cx="{cx}" cy="{cy}" r="{R+6}" fill="none" stroke="#8a7350" stroke-width="5"/>')
    s.add(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="#f3eee4"/>')
    placed=[]
    for _ in range(int(R*R/40)):
        a=r.uniform(0,2*math.pi); d=R*math.sqrt(r.uniform(0,1))*.92; x=cx+d*math.cos(a); y=cy+d*math.sin(a); rad=r.uniform(3.5,8)
        if all((x-px)**2+(y-py)**2>(rad+pr+1.5)**2 for px,py,pr in placed):
            placed.append((x,y,rad))
            s.add(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{rad:.1f}" fill="#f8f4ea" stroke="#1b1712" stroke-width="{rad*.42:.1f}"/>')
s.label('Epineurium','Epinevri',60,300,110,345)
s.label('Perineurium','Perinevri',255,212,300,265)
s.label('Fascicle','Dəstə',150,150,140,62)
s.label('Myelinated axons','Mielinli aksonlar',285,170,280,80)
s.write()

# 3 Ependyma (H&E)
s=Slide('ependyma','#f7e3ea','#eecdd8','#c9748e',13); r=s.rnd
s.add('<path d="M0 0 H400 V150 C300 140 120 160 0 150 Z" fill="#fbf3f6"/>')
s.speckles(160)
for k in range(40):
    x,y=r.randint(10,390),r.randint(210,395)
    s.add(f'<ellipse cx="{x}" cy="{y}" rx="{r.uniform(4,6):.1f}" ry="{r.uniform(3.5,5):.1f}" fill="#5b3a8c" opacity=".85"/>')
for k in range(-1,21):
    x=k*20+10; ytop=150+ (8*math.sin(x/70))
    s.add(f'<rect x="{x-9}" y="{ytop:.1f}" width="18" height="34" rx="3" fill="#e79bb0" stroke="#c97b92" stroke-width="1"/>')
    s.add(f'<ellipse cx="{x}" cy="{ytop+21:.1f}" rx="5.5" ry="7" fill="#4b2a7b"/>')
    for c in range(4):
        cx=x-6+c*4
        s.add(f'<path d="M{cx} {ytop:.1f} q{r.uniform(-2,2):.1f} -6 {r.uniform(-1,1):.1f} -11" stroke="#b56a86" stroke-width="1.2" fill="none"/>')
s.label('Ventricle (CSF)','Mədəcik (BOS)',200,80,200,60)
s.label('Ependymal cells','Ependim hüceyrələri',150,176,140,250)
s.label('Cilia','Kipriklər',272,143,290,105)
s.label('Neuropil','Neyropil',290,320,250,330)
s.write()

# 4 Retina (H&E), vitreous at top, choroid at bottom
s=Slide('retina','#f7e3ea','#eecdd8','#c9748e',14); r=s.rnd
bands=[(0,70,'#fbf3f6'),(70,95,'#f1c6d3'),(95,140,'#efb5c6'),(140,190,'#f1c6d3'),(190,205,'#efb5c6'),(205,270,'#f1c6d3'),(270,322,'#eaa3b8'),(322,334,'#4a2a1e'),(334,400,'#e2879f')]
for y0,y1,c in bands: s.add(f'<rect x="0" y="{y0}" width="400" height="{y1-y0}" fill="{c}"/>')
s.speckles(120,op=.3)
for k in range(14):
    x=r.randint(10,390); s.add(f'<ellipse cx="{x}" cy="{r.randint(76,90)}" rx="7" ry="6" fill="#5b3a8c"/>')
def nucband(y0,y1,n):
    for k in range(n):
        s.add(f'<circle cx="{r.uniform(0,400):.1f}" cy="{r.uniform(y0+4,y1-4):.1f}" r="{r.uniform(3,4.2):.1f}" fill="#3f2370"/>')
nucband(140,190,230); nucband(205,270,420)
for x in range(0,400,5):
    s.add(f'<line x1="{x}" y1="272" x2="{x+r.uniform(-1,1):.1f}" y2="320" stroke="#c97b92" stroke-width="2"/>')
for k in range(8): s.add(f'<ellipse cx="{r.randint(10,390)}" cy="{r.randint(345,390)}" rx="9" ry="5" fill="#c8453f"/>')
s.label('Ganglion cell layer','Qanqlion hüceyrələri qatı',150,82,190,55)
s.label('Inner nuclear layer','Daxili nüvəli qat',300,165,250,124)
s.label('Outer nuclear layer','Xarici nüvəli qat',150,238,150,200)
s.label('Rods and cones','Çöplər və kolbalar',250,296,270,262)
s.label('Pigment epithelium','Piqment epiteli',200,328,200,362)
s.write()

# 5 Node of Ranvier — teased fibres, osmium (myelin)
s=Slide('node-ranvier','#f1ece2','#e4dccb','#b9a98a',15); r=s.rnd
s.speckles(140)
rows=[90,165,240,315]
for i,y in enumerate(rows):
    off=[60,150,20,110][i]; x=-80+off
    while x<480:
        L=r.randint(150,190)
        s.add(f'<rect x="{x}" y="{y-13}" width="{L}" height="26" rx="13" fill="#2a2219"/>')
        s.add(f'<rect x="{x+6}" y="{y-4}" width="{L-12}" height="8" rx="4" fill="#d8cdb5"/>')
        if i==1 and 100<x<260: nx,ny=x+L/2,y-17
        x+=L+10
    s.add(f'<line x1="-10" y1="{y}" x2="410" y2="{y}" stroke="#a89a7c" stroke-width="3"/>')
s.add('<ellipse cx="230" cy="223" rx="22" ry="5" fill="#5b4bb0"/>')
s.label('Node of Ranvier','Ranvier düyünü',245,165,250,128)
s.label('Myelin sheath','Mielin qişası',100,240,120,282)
s.label('Axon','Akson',335,90,320,60)
s.label('Schwann cell nucleus','Şvann hüceyrəsi nüvəsi',230,223,220,350)
s.write()

# 6 Alzheimer plaques and tangles (immunostain, DAB brown + haematoxylin)
s=Slide('plaques-tangles','#f1f2f4','#e2e5ea','#9aa4b5',16); r=s.rnd
s.speckles(160)
for k in range(55):
    s.add(f'<ellipse cx="{r.randint(5,395)}" cy="{r.randint(5,395)}" rx="{r.uniform(3.5,5.5):.1f}" ry="{r.uniform(3,4.5):.1f}" fill="#5a6fa8" opacity=".85"/>')
for cx,cy,R in [(120,130,46),(285,250,52),(110,300,34)]:
    for k in range(90):
        a=r.uniform(0,2*math.pi); d=R*math.sqrt(r.uniform(0,1)); s.add(f'<circle cx="{cx+d*math.cos(a):.1f}" cy="{cy+d*math.sin(a):.1f}" r="{r.uniform(1.2,2.6):.1f}" fill="#8a4f1c" opacity="{r.uniform(.4,.85):.2f}"/>')
    s.add(f'<path d="{blob(cx,cy,R*.32,r,10,.25)}" fill="#6b3812"/>')
for cx,cy in [(270,105),(215,190),(330,150)]:
    s.add(f'<path d="M{cx} {cy-30} C{cx+14} {cy-14} {cx+16} {cy+10} {cx+4} {cy+26} C{cx-4} {cy+30} {cx-14} {cy+18} {cx-12} {cy} C{cx-10} {cy-16} {cx-4} {cy-24} {cx} {cy-30} Z" fill="#7b4416"/>')
    s.add(f'<path d="M{cx} {cy-30} L{cx-2} {cy-52}" stroke="#7b4416" stroke-width="4" stroke-linecap="round"/>')
    s.add(f'<ellipse cx="{cx-2}" cy="{cy+8}" rx="6" ry="5" fill="#5a6fa8"/>')
s.label('Amyloid plaque','Amiloid lövhə',285,250,240,340)
s.label('Neurofibrillary tangle','Neyrofibrilyar yumaq',215,190,200,62)
s.label('Dense core','Sıx nüvə',120,130,95,215)
s.write()

# 7 Lewy body in a substantia nigra neuron (H&E)
s=Slide('lewy-body','#f7e3ea','#eecdd8','#c9748e',17); r=s.rnd
s.speckles(170)
for k in range(30):
    s.add(f'<ellipse cx="{r.randint(5,395)}" cy="{r.randint(5,395)}" rx="{r.uniform(4,6):.1f}" ry="{r.uniform(3.5,5):.1f}" fill="#5b3a8c" opacity=".8"/>')
for cx,cy,R,lb in [(170,190,92,True),(330,330,52,False),(330,80,44,False)]:
    s.add(f'<path d="{blob(cx,cy,R,r,16,.15)}" fill="#e8a6b8" stroke="#c97b92" stroke-width="2"/>')
    for k in range(int(R*1.4)):
        a=r.uniform(0,2*math.pi); d=R*.85*math.sqrt(r.uniform(0,1)); x=cx+d*math.cos(a); y=cy+d*math.sin(a)
        if lb and (x-150)**2+(y-205)**2<34**2: continue
        if lb and (x-205)**2+(y-150)**2<26**2: continue
        s.add(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r.uniform(1.5,3):.1f}" fill="#5a3418" opacity=".9"/>')
    if lb:
        s.add('<circle cx="205" cy="150" r="22" fill="#f4dce4" stroke="#8d5a9e" stroke-width="2"/><circle cx="205" cy="150" r="5" fill="#4b2a7b"/>')
        s.add('<circle cx="150" cy="205" r="30" fill="#fbeef2"/><circle cx="150" cy="205" r="21" fill="#e0567a"/><circle cx="150" cy="205" r="12" fill="#c23560"/>')
s.label('Lewy body','Levi cisimciyi',150,205,130,320)
s.label('Pale halo','Açıq halə',171,185,95,120)
s.label('Neuromelanin','Neyromelanin',210,240,290,250)
s.label('Neuron nucleus','Neyron nüvəsi',205,150,250,70)
s.write()
print('done')
