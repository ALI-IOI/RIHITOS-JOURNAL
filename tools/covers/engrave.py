# Turns the renders from subjects.py into line engravings, lays out the covers and spines, and stamps them into cloth.
#   python engrave.py RENDERS assets/covers.avif [name ...]     needs numpy, scipy, Pillow, fonttools and brotli
# The names after the file pick the books, in order; the sheet is six wide. Keep COVERS in data/journal.js in the same order.
import sys, os, io, zlib, numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
H=os.path.dirname(os.path.abspath(__file__)); K=3; W0,H0,S0=400,576,72; W,HH=W0*K,H0*K
_t={}
def F(w,s):                                           # the site's own font, unpacked from its woff2
    if w not in _t:
        from fontTools.ttLib import TTFont
        p=f"{H}/../../{{}}/chakra-petch-{w}.woff2"; f=TTFont(next(q for q in (p.format("fonts"),p.format("ds/fonts")) if os.path.exists(q))); f.flavor=None; b=io.BytesIO(); f.save(b); _t[w]=b.getvalue()
    return ImageFont.truetype(io.BytesIO(_t[w]),int(s*K))
# subject, title lines, author, cloth, foil, layout, ground pattern; the order is the order in the sheet
C=[("stick",["Make It","Stick"],"Brown · Roediger · McDaniel","#D9D3C4","#1B1F22","disc","rings"),
("parts",["Practical","Electronics","for Inventors"],"Scherz · Monk","#1F4A3C","#E9B97C","plate","grid"),
("chip",["Making","Embedded","Systems"],"Elecia White","#17343B","#D8E6E8","full","trace"),
("shell",["The Linux","Command","Line"],"William Shotts","#20262C","#FF9A4D","disc","lines"),
("cradle",["Effective","Modern C++"],"Scott Meyers","#2C3E63","#DDE6F2","arch","lines"),
("globe",["A Tour","of C++"],"Bjarne Stroustrup","#BFCDD3","#17222B","disc","stars"),
("lock",["The Rust","Programming","Language"],"Klabnik · Nichols","#8A3A1E","#F6D9B8","arch","rings"),
("rover",["Robot","Programming","with ROS 2"],"Francisco Martín Rico","#E0701C","#17191B","plate","topo"),
("arm",["Modern","Robotics"],"Lynch · Park","#1A1D20","#F2EDE2","full","grid"),
("lens",["Robotics,","Vision and","Control"],"Peter Corke","#4A2338","#F0C9A0","disc","rings"),
("governor",["Feedback","Systems"],"Åström · Murray","#C9A24B","#1D1A14","arch","waves"),
("gauss",["Probabilistic","Robotics"],"Thrun · Burgard · Fox","#14283F","#8FD0F0","full","lines"),
("maze",["Planning","Algorithms"],"Steven LaValle","#D8D8D0","#A3400F","plate","grid"),
("uav",["Small","Unmanned","Aircraft"],"Beard · McLain","#8FB6C9","#10202B","full","topo"),
("prop",["Introduction","to Flight"],"John D. Anderson","#6E1F24","#F1D7A6","disc","rings"),
("views",["Multiple","View","Geometry"],"Hartley · Zisserman","#2B3A2C","#DCE8C8","plate","grid"),
("gyro",["State","Estimation","for Robotics"],"Timothy Barfoot","#3A3F78","#F0E4C8","disc","stars"),
("saddle",["Mathematics","for Machine","Learning"],"Deisenroth · Faisal · Ong","#E3DCCB","#1F4E63","full","waves"),
("net",["Understanding","Deep Learning"],"Simon Prince","#0F2E2C","#7FE0C4","arch","lines"),
("nib",["The Craft","of Research"],"Booth · Colomb · Williams","#B9552F","#FBEBD2","arch","waves"),
("cup",["The Mom","Test"],"Rob Fitzpatrick","#E7C9B4","#5A1F1A","disc","lines"),
("tyre",["Traction"],"Weinberg · Mares","#2A2A2C","#F3B33D","plate","waves"),
("torii",["Genki","I & II"],"Banno et al.","#B5281F","#F8EBDD","arch","lines"),
("drone",[],"","#20262C","#FF9A4D","disc","rings")]
hexc=lambda h: np.array([int(h[i:i+2],16)/255 for i in(1,3,5)])**2.2
ss=lambda a,b,x: np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))

def load(d,n,size):
    a=lambda k: np.asarray(Image.open(f"{d}/{n}_{k}.png").convert("RGBA").resize((size,size),Image.LANCZOS),dtype=np.float32)/255
    c,nn,z=a("c"),a("n"),a("d"); return c[...,:3].mean(-1),c[...,3],nn[...,:3]*2-1,z[...,0]
def lines(phase,w):                                   # w: share of the period that is foil, 0..1; edges stay soft for K px
    p=np.abs((phase%1)-.5)*2; g=np.abs(np.gradient(phase,axis=0))+np.abs(np.gradient(phase,axis=1)); g=np.clip(g,1e-4,.5)*2
    return np.clip((w-(1-p))/g+.5,0,1)*(w>.02)
def engrave(d,n,size,light):
    t,a,nn,z=load(d,n,size); m=a>.5; Y,X=np.mgrid[:size,:size].astype(np.float32)
    v=t[m]; lo,hi=np.percentile(v,3),np.percentile(v,97); t=np.clip((t-lo)/(hi-lo),0,1)**.8
    if light: t=1-t
    zz=nd.gaussian_filter(np.where(m,z,.5),1.2); s=nd.gaussian_filter(nn,(1.5,1.5,0)); p=4.6*K
    ph=(Y*.94+X*.34)/p+(s[...,1]*1.5+s[...,0]*1.0)+zz*7                       # the lines bend with the surface
    ph2=(Y*.36-X*.93)/p+(s[...,0]*1.5-s[...,1]*.8)-zz*5
    w1=(.74*ss(.10,1,t)+.10*ss(.05,.16,t)) if not light else .10+.74*ss(.06,1,t); w2=.62*ss(.62,1,t)
    ink=np.maximum(lines(ph,w1),lines(ph2,w2)*.98)
    dz=nd.gaussian_gradient_magnitude(np.where(m,z,2.),K*.55); dn=sum(nd.gaussian_gradient_magnitude(nn[...,i]*m,K*.55) for i in range(3))
    edge=np.maximum(ss(.012,.03,dz),ss(.16,.34,dn)*.95); edge=nd.grey_dilation(edge,size=(2,2))
    gap=nd.binary_dilation(edge>.6,iterations=int(1.0*K))                     # a hair of cloth beside every outline
    ink=np.where(gap,0,ink); ink=np.maximum(ink*m,edge*nd.binary_dilation(m,iterations=K))
    return np.clip(ink,0,1),nd.binary_dilation(m,iterations=int(4*K))
def ground(k,w,h,cx,cy,seed):
    Y,X=np.mgrid[:h,:w].astype(np.float32); X=(X-cx)/K; Y=(Y-cy)/K; r=np.hypot(X,Y); a=np.arctan2(Y,X); rng=np.random.default_rng(seed)
    if k=="rings": return lines(r/7+.35*np.sin(a*12)*ss(40,190,r),.16)
    if k=="lines": return lines(Y/5.5,.12+.16*ss(-190,190,Y))
    if k=="grid": return np.maximum(lines(X/16,.075),lines(Y/16,.075))
    if k=="waves": return lines(Y/7+1.1*np.sin(X/26+Y/60)+.5*np.sin(X/11),.16)
    if k=="topo":
        n=nd.gaussian_filter(rng.standard_normal((h//K//4+2,w//K//4+2)),9); n=nd.zoom(n/n.std(),4*K,order=3)[:h,:w]; return lines(n*3.2,.10)
    if k=="stars":
        o=np.zeros((h,w),np.float32); im=Image.fromarray(o); dr=ImageDraw.Draw(im)
        for _ in range(170):
            x,y=rng.uniform(0,w),rng.uniform(0,h); s=rng.choice([.8,1.1,1.6,2.6],p=[.5,.28,.16,.06])*K; dr.line((x-s,y,x+s,y),1.,max(1,K//2)); dr.line((x,y-s,x,y+s),1.,max(1,K//2))
        return np.maximum(np.asarray(im),lines(r/30,.022))
    if k=="trace":
        im=Image.new("F",(w,h)); dr=ImageDraw.Draw(im)
        for i in range(-9,10):
            for s in(-1,1):
                x=cx+i*18*K; y=cy+s*95*K; b=(abs(i)%4)*16*K; e=y+s*(60*K+b); j=x+np.sign(i)*26*K*(abs(i)%3); dr.line([(x,y),(x,e),(j,e+s*abs(j-x)),(j,cy+s*330*K)],1.,int(1.1*K)); q=2.6*K
                if i%3==0: dr.ellipse((x-q,e-q,x+q,e+q),fill=1.)
        return np.asarray(im)
def shape(kind,w,h,box,grow=0):
    im=Image.new("F",(w,h)); d=ImageDraw.Draw(im); x0,y0,x1,y1=[v*K for v in box]; g=grow*K; x0-=g;y0-=g;x1+=g;y1+=g
    if kind=="disc": d.ellipse((x0,y0,x1,y1),fill=1.)
    elif kind=="arch": r=(x1-x0)/2; d.pieslice((x0,y0,x1,y0+2*r),180,360,fill=1.); d.rectangle((x0,y0+r,x1,y1),fill=1.)
    else: c=16*K; d.polygon([(x0+c,y0),(x1,y0),(x1,y1-c),(x1-c,y1),(x0,y1),(x0,y0+c)],fill=1.)
    return np.asarray(im)
def text(ink,s,font,x,y,anchor="ls",track=0):
    im=Image.fromarray(ink); d=ImageDraw.Draw(im)
    if track:
        for ch in s: d.text((x,y),ch,1.,font,anchor=anchor); x+=d.textlength(ch,font)+track*K
    else: d.text((x,y),s,1.,font,anchor=anchor)
    return np.asarray(im).copy()
def fit(ls,wt,wide,cap):
    s=cap
    while s>12 and max(F(wt,s).getlength(l) for l in ls)>wide*K: s-=1
    return s
def cover(d,i):
    n,tl,by,cl,fo,lay,gr=C[i]; light=hexc(fo).mean()<hexc(cl).mean(); ink=np.zeros((HH,W),np.float32); M=24
    size=fit(tl,700,W0-2*M-14,62 if len(tl)<3 else 45) if tl else 0; lead=size*1.02; th=lead*len(tl)
    art={"disc":(46,34,354,342),"arch":(58,34,342,H0-M-39-th-(16 if len(tl)>2 else 22)),"plate":(M+10,M+10,W0-M-10,352),"full":(M,M,W0-M,H0-M)}[lay]
    if not tl: art=(46,134,354,442)
    ax=(art[0]+art[2])/2; ay=(art[1]+art[3])/2 if lay!="full" else 196; sz={"disc":282,"arch":272,"plate":306,"full":336}[lay]
    if lay=="arch": ay+=12
    q,halo=engrave(d,n,sz*K,light); px,py=int(ax*K-sz*K/2),int(ay*K-sz*K/2)
    big=np.zeros((HH,W),np.float32); hb=np.zeros((HH,W),bool); big[py:py+sz*K,px:px+sz*K]=q; hb[py:py+sz*K,px:px+sz*K]=halo
    area=shape(lay,W,HH,art); g=ground(gr,W,HH,ax*K,ay*K,zlib.crc32(n.encode()))*(area>.5)
    if lay=="full": g*=1-ss(H0-th-104,H0-th-70,np.mgrid[:HH,:W][0]/K)
    ink=np.where(hb,0,g*.9)
    rim=lambda a,b: np.clip(shape(lay,W,HH,art,a)-shape(lay,W,HH,art,b),0,1)
    ink=np.maximum(ink,rim(1.6,0)); 
    if lay!="full": ink=np.maximum(ink,rim(6,5.2)); 
    if lay=="disc":                                   # a graduated ring
        Y,X=np.mgrid[:HH,:W].astype(np.float32); r=np.hypot(X-ax*K,Y-ay*K)/K; a=np.arctan2(Y-ay*K,X-ax*K)/(2*np.pi); R=(art[2]-art[0])/2
        tick=lambda N,r0,r1,wd: (np.abs(((a*N+.5)%1)-.5)*2*np.pi*r/N<wd/2)*(r>R+r0)*(r<R+r1); ink=np.maximum(ink,np.maximum(tick(72,9,13,.9),tick(12,9,18,2.0)))
    ink=np.maximum(ink,big)
    base=H0-M-39; ink=ink.astype(np.float32)
    for k,l in enumerate(tl): ink=text(ink,l,F(700,size),(M+10)*K,(base-(len(tl)-1-k)*lead)*K)
    if by: ink=text(ink,by.upper(),F(600,11.5),(M+10)*K,(H0-M-11)*K,track=.8)
    # corner marks, the same cut corner as the site's buttons
    for x,y,sx,sy in((M-10,M-10,1,1),(W0-M+10,M-10,-1,1),(M-10,H0-M+10,1,-1),(W0-M+10,H0-M+10,-1,-1)):
        im=Image.fromarray(ink); dr=ImageDraw.Draw(im); dr.line([(x*K,(y+sy*18)*K),(x*K,y*K),((x+sx*18)*K,y*K)],1.,int(1.6*K)); ink=np.asarray(im).copy()
    return ink,cl,fo
def spine(i):
    n,tl,by,cl,fo,lay,gr=C[i]; im=Image.new("F",(HH,S0*K)); d=ImageDraw.Draw(im); L=HH; m=S0*K/2      # drawn lying down, then turned
    for x in(16,20,H0-20,H0-16): d.line((x*K,0,x*K,S0*K),1.,int((2.4 if x in(20,H0-20) else 1)*K))
    e=46*K; r=17*K
    if lay=="disc": d.ellipse((e-r,m-r,e+r,m+r),outline=1.,width=2*K); d.ellipse((e-r*.45,m-r*.45,e+r*.45,m+r*.45),fill=1.)
    elif lay=="arch": d.arc((e-r,m-r,e+r,m+r),90,270,1.,2*K); d.line([(e,m-r),(e+r,m-r),(e+r,m+r),(e,m+r)],1.,2*K); d.ellipse((e-r*.4,m-r*.4,e+r*.4,m+r*.4),fill=1.)
    elif lay=="plate": d.polygon([(e-r+6*K,m-r),(e+r,m-r),(e+r,m+r-6*K),(e+r-6*K,m+r),(e-r,m+r),(e-r,m-r+6*K)],outline=1.,width=2*K); d.rectangle((e-r*.4,m-r*.4,e+r*.4,m+r*.4),fill=1.)
    else: d.line((e-r,m-r,e+r,m+r),1.,3*K); d.line((e-r,m+r,e+r,m-r),1.,3*K); d.rectangle((e-r*.4,m-r*.4,e+r*.4,m+r*.4),fill=1.)
    if tl:
        t=" ".join(tl); two=len(t)>20; ls=[t] if not two else [" ".join(tl[:-1]) if len(tl)>2 else tl[0],tl[-1]]
        au="Banno" if by.startswith("Banno") else by.split(" · ")[0].split(" ")[-1]; al=F(600,17).getlength(au); room=(H0-76-34)-al/K-22; s=fit(ls,700,room,38 if not two else 27)
        for k,l in enumerate(ls): d.text((76*K,m+((k-(len(ls)-1)/2)*s*1.0)*K),l,1.,F(700,s),anchor="lm")
        d.text((HH-32*K,m),au,1.,F(600,17),anchor="rm")
    return np.rot90(np.asarray(im),-1).copy(),cl,fo
def stamp(ink,cl,fo,seed,curve=False):
    h,w=ink.shape; rng=np.random.default_rng(seed); Y,X=np.mgrid[:h,:w].astype(np.float32)
    cl,fo=hexc(cl),hexc(fo); dark=fo.mean()<cl.mean()
    t=1.15*K; wv=np.sin(2*np.pi*X/t/2)*np.sin(2*np.pi*Y/t/2); slub=nd.gaussian_filter(rng.standard_normal((h,w)),(K*.5,K*5))+nd.gaussian_filter(rng.standard_normal((h,w)),(K*5,K*.5)); slub/=slub.std(); mott=nd.gaussian_filter(rng.standard_normal((h//8+1,w//8+1)),7); mott=nd.zoom(mott/mott.std(),8,order=1)[:h,:w]
    cloth=1+.02*wv+.026*slub+.03*mott
    press=nd.gaussian_filter(ink,K*.55); gy,gx=np.gradient(press); rel=np.clip((gx*.7+gy*.8)*K*1.0,-1,1)                 # stamped in: lit from the top left
    sheen=.5+.5*np.sin((X*.8+Y*.55)/(150*K)*2*np.pi*.55+.7+.25*mott); foil=(.62+.62*sheen**2+.05*slub) if not dark else (.8+.7*sheen**3+.06*slub)
    vig=1-.13*(((X/w-.42)**2+(Y/h-.36)**2)*1.7); 
    out=cl[None,None]*(cloth*vig*(1-.30*nd.gaussian_filter(ink,K*1.6)*(1-ink)))[...,None]*(1-ink[...,None])+fo[None,None]*foil[...,None]*ink[...,None]+(0 if not dark else .012)*ink[...,None]
    out*=(1+.42*rel)[...,None]
    if curve: u=X/w*2-1; out*=(.62+.46*np.sqrt(np.clip(1-u*u*.92,0,1))-.05*u)[...,None]
    else: hinge=np.exp(-((X/K-13)/2.6)**2); out*=(1-.36*hinge+.10*np.exp(-((X/K-18)/2.4)**2))[...,None]
    im=Image.fromarray((np.clip(out,0,1)**(1/2.2)*255).astype(np.uint8)); return im.resize((w//K,h//K),Image.LANCZOS)
def one(a):
    d,i=a; c,s=stamp(*cover(d,i),i*2+1),stamp(*spine(i),i*2+2,True); return i,c,s
if __name__=="__main__":
    d,out,*only=sys.argv[1:]; names=[c[0] for c in C]; idx=[names.index(n) for n in only] or range(24); col=6; cw=W0+S0
    sheet=Image.new("RGB",(col*cw,-(-len(idx)//col)*H0))
    with ProcessPoolExecutor(6) as ex:
        for k,(i,c,s) in enumerate(ex.map(one,[(d,i) for i in idx])): x,y=k%col*cw,k//col*H0; sheet.paste(s,(x,y)); sheet.paste(c,(x+S0,y))
    sheet.save(out,quality=45,speed=3) if out.endswith("avif") else sheet.save(out); print(sheet.size,os.path.getsize(out)//1024,"KB")
