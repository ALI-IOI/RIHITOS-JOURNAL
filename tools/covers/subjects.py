# Models the 24 cover subjects and renders each three ways (clay, normals, depth) for engrave.py.
#   blender -b --factory-startup -P subjects.py -- OUTDIR [name ...]
import bpy, bmesh, math, sys, os, random
from mathutils import Vector, Matrix, Euler
pi=math.pi; argv=sys.argv[sys.argv.index("--")+1:]; OUT=argv[0]; ONLY=argv[1:]
R=900
def ob(): return bpy.context.object
def smooth(o,a=40):
    bpy.context.view_layer.objects.active=o; o.select_set(True)
    try: bpy.ops.object.shade_smooth_by_angle(angle=math.radians(a))
    except Exception: bpy.ops.object.shade_smooth()
    return o
def tone(o,v): o["v"]=v; return o
def bevel(o,w=.03,s=3):
    m=o.modifiers.new("b","BEVEL"); m.width=w; m.segments=s; m.limit_method="ANGLE"; return o
def box(l,s,r=(0,0,0),b=.03,v=.8):
    bpy.ops.mesh.primitive_cube_add(size=1,location=l,rotation=r); o=ob(); o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if b: bevel(o,b)
    return tone(smooth(o,30),v)
def cyl(l,r,h,rot=(0,0,0),v=.8,n=64,b=.02,r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if r2 is None else r2,depth=h,location=l,rotation=rot); o=ob()
    if b: bevel(o,b)
    return tone(smooth(o,35),v)
def rod(a,b,r,v=.8,n=24):
    a,b=Vector(a),Vector(b); d=b-a; bpy.ops.mesh.primitive_cylinder_add(vertices=n,radius=r,depth=d.length,location=(a+b)/2); o=ob(); o.rotation_mode="QUATERNION"; o.rotation_quaternion=d.to_track_quat("Z","Y"); return tone(smooth(o),v)
def ball(l,r,v=.8,s=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,radius=r,location=l); o=ob(); o.scale=s; return tone(smooth(o,180),v)
def tor(l,R_,r,rot=(0,0,0),v=.8,n=128):
    bpy.ops.mesh.primitive_torus_add(major_radius=R_,minor_radius=r,major_segments=n,minor_segments=24,location=l,rotation=rot); return tone(smooth(ob(),180),v)
def tube(pts,r,cyc=False,v=.8,rad=None):
    c=bpy.data.curves.new("c","CURVE"); c.dimensions="3D"; c.bevel_depth=r; c.bevel_resolution=8; c.use_fill_caps=True
    s=c.splines.new("POLY"); s.points.add(len(pts)-1)
    for i,p in enumerate(pts): s.points[i].co=(*p,1); s.points[i].radius=rad[i] if rad else 1
    s.use_cyclic_u=cyc; s.use_smooth=True; o=bpy.data.objects.new("c",c); bpy.context.collection.objects.link(o); return tone(o,v)
def lathe(prof,l=(0,0,0),v=.8,n=96,rot=(0,0,0)):
    vs=[];fs=[];m=len(prof)
    for i in range(n):
        a=2*pi*i/n; vs+=[(r*math.cos(a),r*math.sin(a),z) for r,z in prof]
    for i in range(n):
        for j in range(m-1): k=((i+1)%n); fs.append((i*m+j,k*m+j,k*m+j+1,i*m+j+1))
    return mesh(vs,fs,l,v,rot)
def mesh(vs,fs,l=(0,0,0),v=.8,rot=(0,0,0),a=50):
    me=bpy.data.meshes.new("m"); me.from_pydata(vs,[],fs); me.validate(); me.update(); o=bpy.data.objects.new("m",me); bpy.context.collection.objects.link(o); o.location=l; o.rotation_euler=rot
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    return tone(smooth(o,a),v)
def surf(f,n=90,s=2,v=.8,th=.05):
    vs=[(x:=-s+2*s*i/n, y:=-s+2*s*j/n, f(x,y)) for i in range(n+1) for j in range(n+1)]; w=n+1
    o=mesh(vs,[(i*w+j,(i+1)*w+j,(i+1)*w+j+1,i*w+j+1) for i in range(n) for j in range(n)],v=v,a=180); m=o.modifiers.new("s","SOLIDIFY"); m.thickness=th; return o
def extr(poly,h,l=(0,0,0),rot=(0,0,0),v=.8,b=.02):
    n=len(poly); vs=[(x,y,-h/2) for x,y in poly]+[(x,y,h/2) for x,y in poly]
    o=mesh(vs,[tuple(range(n)),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],l,v,rot,30); 
    if b: bevel(o,b,2)
    return o
def gear(r,t,h,l=(0,0,0),rot=(0,0,0),v=.8,d=.16):
    p=[]
    for i in range(t):
        for k,rr in((0,r-d),(.22,r-d),(.34,r),(.62,r),(.74,r-d)): a=2*pi*(i+k)/t; p.append((rr*math.cos(a),rr*math.sin(a)))
    return extr(p,h,l,rot,v)
def parent(objs,l=(0,0,0),rot=(0,0,0),s=1):
    M=Matrix.Translation(l)@Euler(rot).to_matrix().to_4x4()@Matrix.Scale(s,4); bpy.context.view_layer.update()
    for o in objs: o.matrix_world=M@o.matrix_world
def new(fn,*a):
    before=set(bpy.data.objects); fn(*a); return [o for o in bpy.data.objects if o not in before]

S={}
def subject(d=(1,-2,1),pad=1.06,persp=60):
    def w(f): S[f.__name__]=(f,d,pad,persp); return f
    return w

@subject((.35,-1,.55))
def stick():                                    # threads that cross and return: a trefoil woven with a ring
    p=[]; N=360
    for i in range(N):
        t=2*pi*i/N; p.append((math.sin(t)+2*math.sin(2*t),.85*math.sin(3*t),math.cos(t)-2*math.cos(2*t)))
    tube(p,.36,True,.95); q=[(1.55*math.cos(2*pi*i/N)*1.05,.5*math.sin(6*pi*i/N),1.55*math.sin(2*pi*i/N)*1.05) for i in range(N)]
    tube(q,.13,True,.55)
@subject((.75,-1.6,.75))
def parts():
    box((0,0,-.1),(5,3,.2),v=.35)
    cyl((-1.55,.35,1.05),.62,2.1,v=.75,b=.1); cyl((-1.55,.35,2.11),.52,.06,v=.95); box((-1.55,.35,2.15),(.9,.05,.02),b=0,v=.3); box((-1.55,.35,2.15),(.05,.9,.02),b=0,v=.3); tor((-1.55,.35,.25),.62,.035,v=.4)
    for x in(-.2,.0): pass
    lathe([(0,0),(.42,0),(.42,.5),(.37,.95),(0,1.0)],(-.1,.75,.55),.95); cyl((-.1,.75,.52),.5,.1,v=.8)   # LED
    lathe([(.42,0),(.42,.45),(.40,.62),(.33,.8),(.2,.93),(0,.99)],(-.1,.75,.62),.95)
    rod((-.25,.75,0),(-.25,.75,.55),.04,.9); rod((.05,.75,0),(.05,.75,.55),.04,.9)
    box((1.35,.75,1.45),(1.1,.32,1.0),v=.4); box((1.35,.86,2.15),(1.1,.1,.75),v=.9,b=.02); cyl((1.35,.80,2.22),.17,.2,(pi/2,0,0),v=.2)  # TO-220
    for x in(-.33,0,.33): box((1.35+x,.75,.45),(.09,.05,1.0),b=0,v=.95)
    box((.75,-.65,.4),(2.3,.75,.4),v=.35,b=.04); cyl((-.3,-.65,.6),.1,.02,v=.8,b=0)
    for i in range(8):
        for s in(-1,1): box((-.2+i*.27,-.65+s*.42,.28),(.1,.12,.36),b=.01,v=.95)
    rod((-2.3,-.95,.25),(-.6,-.95,.25),.035,.95); lathe([(0,-.45),(.13,-.45),(.19,-.38),(.19,-.25),(.14,-.18),(.14,.18),(.19,.25),(.19,.38),(.13,.45),(0,.45)],(-1.45,-.95,.27),.8,rot=(0,pi/2,0))
    for x in(-.28,-.08,.1,.3): cyl((-1.45+x,-.95,.27),.155 if abs(x)<.2 else .2,.07,(0,pi/2,0),v=.15,b=0)
@subject((.55,-1,.95))
def chip():
    box((0,0,-.14),(5.6,5.6,.16),v=.03); box((0,0,.42),(3.1,3.1,.7),v=.95,b=.09); box((0,0,.8),(1.8,1.8,.1),v=.04,b=.02)
    for i in range(3):
        for j in range(3): box((-.5+i*.5,-.5+j*.5,.9),(.34,.34,.14),b=.02,v=.95 if (i+j)%2 else .35)
    cyl((-1.2,-1.2,.78),.14,.03,v=.95,b=0)
    for i in range(7):
        t=-1.26+i*.42
        for k in range(4):
            a=k*pi/2; c,s=math.cos(a),math.sin(a); f=lambda x,y,z:(x*c-y*s,x*s+y*c,z)
            tube([f(t,1.5,.42),f(t,1.85,.42),f(t,1.98,-.0),f(t,2.35,-.02)],.095,v=.95)
@subject((.12,-1,.18))
def shell():                                    # the shell: a nautilus, cut open
    b=.176; pts=[];rad=[];N=420; T=2*pi*2.6
    vs=[];fs=[];m=36
    for i in range(N+1):
        t=T*i/N; r=.16*math.exp(b*t); cx,cz=r*math.cos(-t+2.6),r*math.sin(-t+2.6); w=r*.44*(1+.035*math.sin(t*9)); ex=Vector((math.cos(-t+2.6),0,math.sin(-t+2.6)))
        for j in range(m): a=2*pi*j/m; q=ex*(w*math.cos(a)*1.08)+Vector((0,1.15*w*math.sin(a),0)); vs.append((cx+q.x,q.y,cz+q.z))
    for i in range(N):
        for j in range(m): fs.append((i*m+j,(i+1)*m+j,(i+1)*m+(j+1)%m,i*m+(j+1)%m))
    o=mesh(vs,fs,v=.92,a=180)
    mo=o.modifiers.new("s","SOLIDIFY"); mo.thickness=.05
    r=.16*math.exp(b*T); ball((r*math.cos(-T+2.6),0,r*math.sin(-T+2.6)),r*.36,.25)
@subject((.75,-1.5,.35))
def cradle():                                   # Newton's cradle: motion handed over, not copied
    box((0,0,-1.75),(4.4,2,.18),v=.4,b=.05)
    for y in(-.8,.8): tube([(-1.95,y,-1.7),(-1.95,y,1.55),(-1.85,y,1.7),(1.85,y,1.7),(1.95,y,1.55),(1.95,y,-1.7)],.06,v=.9)
    for i in range(5):
        x=-1.12+i*.56; a=-.62 if i==0 else 0; bx,bz=x+2.45*math.sin(a),1.7-2.45*math.cos(a); ball((bx,0,bz),.278,.95)
        for y in(-.8,.8): rod((x,y,1.7),(bx,0,bz+.2),.014,.95)
@subject((.5,-1.4,.6))
def globe():                                    # a tour: a globe in its stand, with the route pinned on it
    ball((0,0,0),1.5,.6)
    for k in range(6): tor((0,0,0),1.505,.014,(pi/2,0,k*pi/6),.95)
    for z in(-1,-.5,0,.5,1): tor((0,0,z),math.sqrt(1.505**2-z*z),.014,v=.95)
    P=[];n=60
    for i in range(n+1): t=i/n; la=-.5+1.2*t+.25*math.sin(t*9); lo=-2.5+2.1*t; P.append((1.56*math.cos(la)*math.cos(lo),1.56*math.cos(la)*math.sin(lo),1.56*math.sin(la)))
    tube(P,.05,v=.1)
    for i in(0,20,40,60): p=Vector(P[i]); q=p*1.22; rod(p,q,.022,.95); ball(q,.1,.95)
    tor((0,0,0),1.78,.06,(pi/2,0,.35),.9); cyl((0,0,-2.05),.1,.5,v=.9); lathe([(0,-2.6),(1.05,-2.6),(1.05,-2.5),(.85,-2.42),(.3,-2.36),(.12,-2.2),(0,-2.2)],v=.7)
@subject((.45,-1.6,.35))
def lock():                                     # ownership: one key, one owner
    box((0,0,-.55),(2.3,.8,2),v=.75,b=.16); tube([(-.72,0,.4),(-.72,0,1.15)]+[(-.72*math.cos(a),0,1.15+.72*math.sin(a)) for a in [pi*i/40 for i in range(41)]]+[(.72,0,1.15),(.72,0,.4)],.17,v=.95)
    cyl((0,-.41,-.4),.24,.05,(pi/2,0,0),v=.05,b=0); extr([(-.1,0),(.1,0),(.17,-.55),(-.17,-.55)],.05,(0,-.41,-.42),(pi/2,0,0),.05,0); tor((0,-.41,-.45),.62,.035,(pi/2,0,0),.95)
    for x in(-.95,.95):
        for z in(-1.35,.25): ball((x,-.4,z),.07,.95)
    k=new(lambda:(tor((0,0,.95),.36,.1,(pi/2,0,0),.95),rod((0,0,.6),(0,0,-.9),.085,.95),tor((0,0,.5),.1,.05,v=.95),box((.2,0,-.72),(.32,.1,.13),b=.01,v=.95),box((.17,0,-.46),(.25,.1,.12),b=.01,v=.95)))
    parent(k,(1.55,-.95,-.75),(0,.42,0),.95)
def wheel(l,r=.5,w=.34,rot=(0,pi/2,0)):
    a=new(lambda:(cyl((0,0,0),r,w,v=.25,b=.06),cyl((0,0,0),r*.58,w+.04,v=.95),cyl((0,0,0),r*.2,w+.1,v=.4),[box((r*math.cos(t),r*math.sin(t),0),(.09,.13,w*.96),(0,0,t),b=.01,v=.35) for t in [2*pi*i/18 for i in range(18)]])); parent(a,l,rot)
@subject((1.1,-1.5,.75))
def rover():
    for y in(-.95,.95):
        for x in(-1.25,0,1.25): wheel((x,y,.5),.5,.34,(pi/2,0,0))
        tube([(-1.25,y*.78,.5),(-.55,y*.74,.98),(.2,y*.74,1.0),(1.25,y*.78,.5)],.06,v=.9)
    box((0,0,1.2),(2.5,1.15,.42),v=.8,b=.06); box((-.35,0,1.52),(1.7,1.75,.06),(0,.0,0),b=.01,v=.3)
    for i in range(6): box((-.35-.7+i*.28,0,1.56),(.02,1.72,.02),b=0,v=.95)
    for i in range(4): box((-.35,-.6+i*.4,1.56),(1.68,.02,.02),b=0,v=.95)
    cyl((.95,0,1.85),.07,.95,v=.9); box((.98,0,2.4),(.34,.8,.34),v=.85,b=.05)
    for y in(-.22,.22): cyl((1.17,y,2.4),.13,.12,(0,pi/2,0),v=.2); tor((1.24,y,2.4),.12,.025,(0,pi/2,0),.95)
    cyl((-1.05,.35,2.0),.02,1.0,v=.95); ball((-1.05,.35,2.5),.06,.95); cyl((.35,0,1.63),.28,.24,v=.35); cyl((.35,0,1.78),.24,.08,v=.95)
@subject((.9,-1.7,.4))
def arm():
    lathe([(0,0),(1.05,0),(1.05,.14),(.72,.22),(.62,.6),(0,.6)],v=.45); cyl((0,0,.82),.56,.5,v=.9,b=.05); box((0,0,1.25),(.75,.9,.7),v=.85,b=.12)
    j1=Vector((0,0,1.45)); j2=Vector((-.75,0,3.25)); j3=Vector((1.05,0,3.95)); j4=Vector((1.95,0,3.05))
    def link(a,b,w,v=.95):
        d=b-a; o=box((a+b)/2,(w,w*.95,d.length),b=.1,v=v); o.rotation_mode="QUATERNION"; o.rotation_quaternion=d.to_track_quat("Z","Y")
    link(j1,j2,.46); link(j2,j3,.38); link(j3,j4,.26)
    for j,r,w in((j1,.44,1.0),(j2,.38,.86),(j3,.29,.64),(j4,.2,.44)): cyl(j,r,w,(pi/2,0,0),v=.35,b=.03); cyl(j,r*.62,w+.06,(pi/2,0,0),v=.95); cyl(j,r*.22,w+.12,(pi/2,0,0),v=.2)
    box(j4+Vector((.08,0,-.32)),(.34,.5,.24),v=.5,b=.03)
    for s in(-1,1): tube([j4+Vector((.08,s*.13,-.44)),j4+Vector((.08,s*.33,-.7)),j4+Vector((.08,s*.22,-1.08))],.06,v=.95)
    box((2.03,0,1.72),(.42,.42,.42),(0,0,.4),v=.6); box((2.03,0,1.42),(1.2,1.2,.1),v=.4)
    rod((2.03,0,0),(2.03,0,1.4),.1,.8); cyl((2.03,0,.05),.5,.1,v=.45)
@subject((.42,-1.4,.26))
def lens():
    rot=(pi/2,0,0)
    cyl((0,.75,0),1.45,1.7,rot,.3,96,.06); cyl((0,-.25,0),1.62,.5,rot,.45,96,.05); tor((0,-.5,0),1.42,.14,rot,.95); tor((0,.3,0),1.5,.05,rot,.9)
    for i in range(40): a=2*pi*i/40; box((1.62*math.cos(a),-.25,1.62*math.sin(a)),(.07,.4,.13),(0,-a,0),b=0,v=.95)
    cyl((0,-.4,0),1.3,.3,rot,.08,96,0); N=8
    for i in range(N):                          # the aperture: eight blades round an open centre
        a=2*pi*i/N; b=a+2*pi/N; c=lambda r,t:(r*math.cos(t),r*math.sin(t)); q=.62
        extr([c(q,a),c(1.32,a-.15),c(1.36,a+.3),c(1.32,b-.15),c(q,b)],.05,(0,-.62+.035*(i%2),0),rot,.95 if i%2 else .35,.008)
    cyl((0,-.52,0),.6,.02,rot,.02,8,0); ball((-.2,-.62,.2),.1,.95,(1,.3,1))
@subject((.45,-1.7,.32))
def governor():                                 # the flyball governor, the first famous feedback loop
    lathe([(0,-2.1),(1.25,-2.1),(1.25,-1.95),(.9,-1.85),(.35,-1.75),(.22,-1.6),(0,-1.6)],v=.5); rod((0,0,-1.7),(0,0,2.0),.09,.9); ball((0,0,2.12),.2,.95); cyl((0,0,1.62),.26,.24,v=.8)
    lathe([(0,-.05),(.34,-.05),(.34,.05),(.2,.1),(.2,.32),(.34,.37),(.34,.47),(0,.47)],(0,0,-.75),.85)
    for s in(-1,1):
        a=.82; e=Vector((s*2.05*math.sin(a),0,1.6-2.05*math.cos(a)*1.02)); m=Vector((s*1.15*math.sin(a),0,1.6-1.15*math.cos(a)*1.02)); rod((s*.2,0,1.6),e,.06,.95); ball(e,.46,.92); rod(m,(s*.25,0,-.55),.05,.95); ball(m,.1,.5); ball((s*.24,0,-.55),.09,.5); ball((s*.22,0,1.6),.1,.5)
    gear(.75,22,.16,(0,0,-1.45),v=.75,d=.1); gear(.42,14,.18,(.98,0,-1.2),(0,pi/2,0),.9,.09); rod((1,0,-1.2),(1.9,0,-1.2),.07,.9)
    tube([(-.34,0,-.52),(-1.7,0,-.62),(-1.85,0,-.8),(-1.85,0,-1.75)],.045,v=.9); cyl((-1.85,0,-1.85),.22,.35,v=.6)
@subject((.7,-1.3,.85))
def gauss():                                    # belief: a landscape of probability
    f=lambda x,y:1.9*math.exp(-((x-.5)**2+(y-.3)**2)/.32)+.95*math.exp(-((x+.95)**2/.22+(y+.55)**2/.4))+.55*math.exp(-((x-.2)**2/.5+(y+1.25)**2/.12))
    surf(f,120,2,.9,.04)
    for k in range(-4,5):
        c=k*.5; pts=[(c,-2+4*i/80,f(c,-2+4*i/80)+.012) for i in range(81)]; tube(pts,.013,v=.1); tube([(p[1],p[0],f(p[1],p[0])+.012) for p in pts],.013,v=.1)
    box((0,0,-.2),(4.1,4.1,.25),v=.4)
    rod((.5,.3,1.9),(.5,.3,2.6),.03,.95); extr([(0,0),(.7,.2),(0,.42)],.02,(.5,.3,2.2),(pi/2,0,0),.95,0)
@subject((.55,-1,1.5))
def maze():
    random.seed(4); n=5; W={}; seen={(0,0)}; st=[(0,0)]; par={}
    while st:
        x,y=st[-1]; o=[(x+a,y+b) for a,b in((1,0),(-1,0),(0,1),(0,-1)) if 0<=x+a<n and 0<=y+b<n and (x+a,y+b) not in seen]
        if o: q=random.choice(o); W[frozenset(((x,y),q))]=1; par[q]=(x,y); seen.add(q); st.append(q)
        else: st.pop()
    k=.8; c=lambda x,y:((x-(n-1)/2)*k,(y-(n-1)/2)*k); box((0,0,-.05),(n*k+.3,n*k+.3,.14),v=.35)
    def wall(x,y,sx,sy): box((x,y,.26),(sx,sy,.5),b=.02,v=.75)
    for i in range(n+1):
        for j in range(n):
            if i in(0,n):
                if not((i==0 and j==0) or (i==n and j==n-1)): wall((i-n/2)*k,(j-(n-1)/2)*k,.12,k+.12)
                wall((j-(n-1)/2)*k,(i-n/2)*k,k+.12,.12)
            else:
                if frozenset(((i-1,j),(i,j))) not in W: wall((i-n/2)*k,(j-(n-1)/2)*k,.12,k+.12)
                if frozenset(((j,i-1),(j,i))) not in W: wall((j-(n-1)/2)*k,(i-n/2)*k,k+.12,.12)
    p=[(n-1,n-1)]
    while p[-1] in par: p.append(par[p[-1]])
    tube([(*c(*q),.1) for q in p],.085,v=1); ball((*c(0,0),.2),.16,1); ball((*c(n-1,n-1),.2),.16,1); rod((*c(n-1,n-1),.2),(*c(n-1,n-1),1.1),.025,1); extr([(0,0),(.5,.16),(0,.32)],.02,(*c(n-1,n-1),.78),(pi/2,0,0),1,0)
def foil(ch,t=.14,n=24):
    u=[];l=[]
    for i in range(n+1):
        x=(1-math.cos(pi*i/n))/2; y=5*t*(.2969*math.sqrt(x)-.126*x-.3516*x*x+.2843*x**3-.1036*x**4); c=.04*4*x*(1-x); u.append(((x-.3)*ch,(c+y)*ch)); l.append(((x-.3)*ch,(c-y)*ch))
    return u+l[-2:0:-1]
def wing(secs,v=.9):                            # [(y,x,z,chord)]
    vs=[];m=0
    for y,x,z,ch in secs: p=foil(ch); m=len(p); vs+=[(x+a,y,z+b) for a,b in p]
    fs=[(i*m+j,i*m+(j+1)%m,(i+1)*m+(j+1)%m,(i+1)*m+j) for i in range(len(secs)-1) for j in range(m)]+[tuple(range(m)),tuple(range(len(vs)-m,len(vs)))]
    return mesh(vs,fs,v=v,a=60)
@subject((-1.1,-1.25,.95),1.04)
def uav():
    lathe([(0,-1.75),(.2,-1.6),(.33,-1.2),(.36,-.6),(.3,.3),(.14,1.2),(.09,2.4),(0,2.42)],v=.85,rot=(0,pi/2,0))
    wing([(-3.1,.12,.5,.42),(-2.6,.02,.38,.62),(0,-.15,.28,.95),(2.6,.02,.38,.62),(3.1,.12,.5,.42)],.95); wing([(-.85,2.2,.1,.36),(0,2.1,.08,.5),(.85,2.2,.1,.36)],.9)
    w=wing([(0,2.1,0,.55),(.85,2.32,0,.34)],.9); w.rotation_euler=(pi/2,0,0)
    cyl((-1.78,0,0),.1,.2,(0,pi/2,0),v=.3)
    for a in(.5,.5+pi): o=box((-1.86,.5*math.cos(a),.5*math.sin(a)),(.03,1.0,.13),(a,0,0),b=.01,v=.7)
    ball((-1.0,0,-.33),.19,.3); cyl((-1.12,-.06,-.36),.08,.12,(0,pi/2,.4),v=.95)
    for y in(-1.7,1.7): box((.35,y,.37),(.02,1.3,.03),b=0,v=.1)
@subject((.25,-1.5,.12))
def prop():                                     # a radial engine and its propeller
    r=(pi/2,0,0); cyl((0,.35,0),.72,.7,r,.6,64,.08)
    for i in range(9):
        a=2*pi*i/9+pi/2; d=Vector((math.cos(a),0,math.sin(a)))
        for k in range(8): o=cyl(d*(.82+k*.1)+Vector((0,.4,0)),.29 if k<7 else .22,.055,v=.8 if k%2 else .55,b=0,n=32); o.rotation_mode="QUATERNION"; o.rotation_quaternion=d.to_track_quat("Z","Y")
        rod(d*.6+Vector((0,.02,0)),d*1.55+Vector((0,.12,0)),.035,.95)
    tor((0,.5,0),1.85,.12,r,.75)
    lathe([(0,.62),(.12,.55),(.24,.36),(.3,.1),(.3,0),(0,0)],(0,-.35,0),.95,rot=(pi/2,0,0))
    for i in range(3):
        a=2*pi*i/3+.35; vs=[];n=26;m=14
        for q in range(n+1):
            t=q/n; R0=.22+2.35*t; ch=(.17+.36*math.sin(pi*min(1,t*1.02)**.8))*(1 if t<.93 else max(.12,1-(t-.93)*12)); tw=1.05-.75*t
            for w in range(m): b=2*pi*w/m; x=ch*.5*math.cos(b); y=.055*(1-.6*t)*math.sin(b); X=x*math.cos(tw)-y*math.sin(tw); Y=x*math.sin(tw)+y*math.cos(tw); vs.append((R0*math.cos(a)-X*math.sin(a),-.5+Y,R0*math.sin(a)+X*math.cos(a)))
        mesh(vs,[(q*m+w,q*m+(w+1)%m,(q+1)*m+(w+1)%m,(q+1)*m+w) for q in range(n) for w in range(m)],v=.95,a=60)
@subject((.35,-1.5,.95))
def views():                                    # two cameras, one object
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=.62,location=(0,.9,.75)); tone(ob(),.9); bevel(ob(),.03)
    box((0,.2,-.12),(5.2,4.0,.12),v=.35)
    for i in range(9): box((-2.4+i*.6,.2,-.05),(.015,3.9,.015),b=0,v=.8)
    for i in range(7): box((0,-1.6+i*.6,-.05),(5.1,.015,.015),b=0,v=.8)
    T=Vector((0,.9,.75))
    for s in(-1,1):
        p=Vector((s*1.85,-1.35,.62)); d=(T-p).normalized(); q=d.to_track_quat("Y","Z")
        a=new(lambda:(box((0,0,0),(.62,.5,.5),v=.75,b=.05),cyl((0,.38,0),.2,.3,(pi/2,0,0),v=.3),tor((0,.53,0),.2,.035,(pi/2,0,0),.95),box((0,-.05,.3),(.26,.2,.12),v=.9)))
        M=Matrix.Translation(p)@q.to_matrix().to_4x4(); bpy.context.view_layer.update()
        for o in a: o.matrix_world=M@o.matrix_world
        c=[M@Vector((x*.62,1.35,z*.48)) for x,z in((-1,-1),(1,-1),(1,1),(-1,1))]; e=M@Vector((0,.5,0))
        for i in range(4): rod(e,c[i],.016,.95); rod(c[i],c[(i+1)%4],.022,.95)
        rod(e,T,.02,.95); rod(p-Vector((0,0,.2)),(p.x,p.y,-.06),.05,.8)
@subject((.55,-1.6,.5))
def gyro():
    t=(.32,.22,0)
    a=new(lambda:(lathe([(0,-.12),(.55,-.07),(.95,-.16),(1.15,-.16),(1.15,.16),(.95,.16),(.55,.07),(0,.12)],v=.9),rod((0,0,-1.5),(0,0,1.5),.05,.95),ball((0,0,1.5),.1,.95),ball((0,0,-1.5),.1,.95),lathe([(0,.35),(.18,.3),(.18,-.3),(0,-.35)],v=.4),tor((0,0,0),1.42,.07,(pi/2,0,0),.85),tor((0,0,0),1.42,.05,(0,0,0),.7)))
    parent(a,(0,0,.25),t)
    tor((0,0,.25),1.8,.09,(pi/2,0,.5),.95); 
    for s in(-1,1): d=Vector((math.cos(.5),math.sin(.5),0))*s; rod(Vector((0,0,.25))+d*1.4,Vector((0,0,.25))+d*1.82,.06,.95)
    rod((0,0,-1.6),(0,0,-1.95),.11,.8); lathe([(0,-2.35),(1.0,-2.35),(1.0,-2.25),(.7,-2.15),(.25,-2.05),(.12,-1.85),(0,-1.85)],v=.5)
@subject((.9,-1.35,.8))
def saddle():                                   # a loss surface and the way down it
    f=lambda x,y:.42*(x*x-y*y)*.55+.22*math.sin(1.8*x)*math.cos(1.5*y)
    surf(f,110,1.8,.9,.05)
    for k in range(-6,7):
        c=k*.3; pts=[(c,-1.8+3.6*i/70,f(c,-1.8+3.6*i/70)+.012) for i in range(71)]; tube(pts,.012,v=.15); tube([(p[1],p[0],f(p[1],p[0])+.012) for p in pts],.012,v=.15)
    x,y=1.5,.12; P=[]
    for i in range(300):
        h=1e-3; gx=(f(x+h,y)-f(x-h,y))/2/h; gy=(f(x,y+h)-f(x,y-h))/2/h; x-=.03*gx; y-=.03*gy; P.append((x,y,f(x,y)+.06))
        if abs(y)>1.65 or abs(x)>1.75: break
    tube(P,.045,v=.05); ball((P[0][0],P[0][1],P[0][2]+.13),.2,1); ball((P[-1][0],P[-1][1],P[-1][2]+.05),.11,1)
@subject((.75,-1.5,.5))
def net():
    L=[3,5,5,4,2]; P=[]
    for i,n in enumerate(L): P.append([Vector((-2.2+i*1.1,(j-(n-1)/2)*.12,(j-(n-1)/2)*.82)) for j in range(n)])
    Q=[[q+Vector((0,d,0)) for d in(-.7,.7) for q in p] for p in P]
    for a,b in zip(Q,Q[1:]):
        for i,u in enumerate(a):
            for j,v in enumerate(b): rod(u,v,.012 if (i+2*j)%3 else .028,.7,8)
    for i,p in enumerate(Q):
        for j,q in enumerate(p): ball(q,.23,.95 if (i+j)%3 else .4)
@subject((-.25,-1.5,.2),1.03)
def nib():                                      # the pen that writes the claim
    vs=[];fs=[];n=70;m=30
    for i in range(n+1):
        t=i/n; z=-2+3.2*t; w=.02+.78*math.sin(min(1,t*1.25)*pi/2)**1.35 if t<.8 else .8-.16*(t-.8)/.2; 
        for j in range(m+1): a=(-1+2*j/m)*1.15; vs.append((w*math.sin(a)/math.sin(1.15),-w*.62*math.cos(a),z))
    for i in range(n):
        for j in range(m): fs.append((i*(m+1)+j,i*(m+1)+j+1,(i+1)*(m+1)+j+1,(i+1)*(m+1)+j))
    o=mesh(vs,fs,v=.95,a=180); s=o.modifiers.new("s","SOLIDIFY"); s.thickness=.05
    W=lambda z:(lambda t:.02+.78*math.sin(min(1,t*1.25)*pi/2)**1.35)((z+2)/3.2)
    cyl((0,-W(.1)*.62-.03,.1),.15,.1,(pi/2,0,0),v=.02,b=0); tor((0,-W(.1)*.62-.05,.1),.17,.03,(pi/2,0,0),.95); tube([(0,-W(z)*.62-.02,z) for z in [-1.9+1.9*i/30 for i in range(31)]],.026,v=.01)
    for z,w in((.55,.62),(.7,.66)): tube([(w*math.sin(a),-.5*math.cos(a)-.02,z) for a in [(-1+2*i/20)*.95 for i in range(21)]],.018,v=.2)
    lathe([(.6,0),(.66,.05),(.66,.2),(.6,.28),(.58,.9),(.62,2.0),(0,2.0)],(0,0,1.05),.45); tor((0,0,1.18),.66,.05,v=.95); tor((0,0,1.95),.61,.03,v=.95)
    parent([o for o in bpy.data.objects if o.type in("MESH","CURVE")],(0,0,0),(0,.5,0))
    tube([(-1.02+.0*i-1.5*i/60+0,-.1,-1.86+.12*math.sin(i*.55)*(1-i/75)) for i in range(61)],.03,v=.95)
@subject((.55,-1.5,.7))
def cup():
    lathe([(0,-1.0),(.45,-1.0),(.5,-.9),(.42,-.84),(.75,-.6),(1.02,-.15),(1.12,.42),(1.17,.5),(1.12,.5),(1.05,.42),(.95,-.1),(.7,-.5),(0,-.62)],v=.95); cyl((0,0,.22),1.06,.02,v=.25,b=0)
    lathe([(0,-1.12),(.55,-1.12),(.6,-1.05),(1.3,-.98),(1.85,-.78),(1.9,-.72),(1.82,-.72),(1.3,-.9),(.6,-.97),(0,-.97)],v=.85)
    tube([(1.03,0,.3),(1.35,0,.38),(1.62,0,.22),(1.66,0,-.08),(1.45,0,-.36),(.92,0,-.38)],.085,v=.95)
    tor((0,0,.02),1.06,.02,v=.3); tor((0,0,-.1),1.03,.014,v=.3)
    for s in(-1,1): tube([(s*.35+.2*math.sin(i*.22+s),0,.55+i*.035) for i in range(44)],.06,v=.8,rad=[max(.05,math.sin(pi*i/43)) for i in range(44)])
    rod((-.6,-1.35,-.72),(-1.75,-.75,-.6),.04,.95); ball((-.45,-1.42,-.74),.22,.95,(1.2,.8,.3))
@subject((1.25,-1.3,.35))
def tyre():
    r=(pi/2,0,0); tor((0,0,0),1.45,.58,r,.4)
    for i in range(34):
        a=2*pi*i/34
        for s in(-1,0,1): p=.62*s; R0=1.45+.57*math.cos(p); o=box((R0*math.cos(a+.05*s),.57*math.sin(p)*1.0,R0*math.sin(a+.05*s)),(.16,.27,.2),(0,-a-.05*s,.25*s),b=.02,v=.85)
    cyl((0,0,0),.98,.62,r,.9,96,.05); cyl((0,-.3,0),.84,.12,r,.25,64,.02)
    for i in range(6): a=2*pi*i/6+.3; o=box((.5*math.cos(a),-.33,.5*math.sin(a)),(.72,.14,.2),(0,-a,0),b=.04,v=.95)
    cyl((0,-.36,0),.26,.2,r,.95,48,.04)
    for i in range(5): a=2*pi*i/5; cyl((.16*math.cos(a),-.47,.16*math.sin(a)),.035,.05,r,.2,6,0)
@subject((.35,-1.7,.22),1.03)
def torii():
    for s in(-1,1): o=cyl((s*1.35,0,.1),.17,3.2,(0,-s*.045,0),.9,48); cyl((s*1.42,0,-1.45),.27,.32,v=.4)
    vs=lambda w,h,z,c:[(x,z+c*(x/w)**2) for x in [-w+2*w*i/24 for i in range(25)]]+[(x,z+h+c*1.25*(x/w)**2) for x in [w-2*w*i/24 for i in range(25)]]
    extr(vs(2.25,.26,1.85,.2),.5,rot=(pi/2,0,0),v=.35); extr(vs(2.05,.2,1.64,.16),.38,rot=(pi/2,0,0),v=.95); box((0,0,1.05),(3.4,.2,.26),v=.95); box((0,0,1.4),(.36,.14,.46),v=.9)
    for i in range(5): box((0,-.45-.42*i,-1.68-.16*i),(3.0+.35*i,.5,.16),v=.65,b=.02)
    m=surf(lambda x,y:max(0,2.3-1.05*math.sqrt(x*x+y*y)**.82)+.05*math.sin(9*math.atan2(y,x)),100,3,.55,.02); m.location=(0,7,-1.55)
@subject((.7,-1.3,1.0))
def drone():
    box((0,0,0),(1.2,.8,.3),v=.85,b=.09); box((0,0,.2),(.8,.5,.14),v=.4,b=.03)
    for x,y in((1,1),(1,-1),(-1,1),(-1,-1)):
        e=Vector((x*1.45,y*1.35,.1)); rod((x*.45,y*.3,0),e,.09,.8); cyl(e+Vector((0,0,.08)),.2,.32,v=.45); cyl(e+Vector((0,0,.28)),.07,.1,v=.95); tor(e+Vector((0,0,.3)),.95,.035,v=.95)
        for q in(0,pi): a=.6*x*y+q; o=box(e+Vector((.42*math.cos(a),.42*math.sin(a),.31)),(.84,.14,.025),(.22,0,a),b=.005,v=.95)
        rod(e+Vector((0,0,-.05)),e+Vector((0,0,-.5)),.04,.8)
    ball((.45,-.25,-.24),.2,.3); 

# ---- rendering
sc=bpy.context.scene
def clear():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o,do_unlink=True)
    for c in (bpy.data.meshes,bpy.data.curves,bpy.data.materials,bpy.data.lights,bpy.data.cameras):
        for d in list(c): c.remove(d)
def emit(kind,lo=0,hi=1):
    m=bpy.data.materials.new(kind); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; n.clear(); out=n.new("ShaderNodeOutputMaterial"); e=n.new("ShaderNodeEmission"); l.new(e.outputs[0],out.inputs[0])
    if kind=="nor":
        g=n.new("ShaderNodeNewGeometry"); t=n.new("ShaderNodeVectorTransform"); t.vector_type="NORMAL"; t.convert_from="WORLD"; t.convert_to="CAMERA"; a=n.new("ShaderNodeVectorMath"); a.operation="MULTIPLY_ADD"; a.inputs[1].default_value=(.5,.5,.5); a.inputs[2].default_value=(.5,.5,.5)
        l.new(g.outputs["Normal"],t.inputs[0]); l.new(t.outputs[0],a.inputs[0]); l.new(a.outputs[0],e.inputs[0])
    else:
        c=n.new("ShaderNodeCameraData"); r=n.new("ShaderNodeMapRange"); r.inputs[1].default_value=lo; r.inputs[2].default_value=hi; l.new(c.outputs["View Z Depth"],r.inputs[0]); l.new(r.outputs[0],e.inputs[0])
    return m
def setup():
    sc.render.engine="CYCLES"; sc.render.resolution_x=sc.render.resolution_y=R; sc.render.film_transparent=True; sc.render.image_settings.file_format="PNG"; sc.render.image_settings.color_mode="RGBA"; sc.render.image_settings.color_depth="16"
    sc.view_settings.view_transform="Raw"; sc.cycles.use_denoising=True
    try:
        p=bpy.context.preferences.addons["cycles"].preferences; p.compute_device_type="OPTIX"; p.get_devices()
        for d in p.devices: d.use=d.type!="CPU"
        sc.cycles.device="GPU"
    except Exception as e: print("CPU",e)
def go(name):
    f,d,pad,persp=S[name]; clear(); f(); bpy.context.view_layer.update()
    dg=bpy.context.evaluated_depsgraph_get(); pts=[]
    for o in bpy.data.objects:
        e=o.evaluated_get(dg); me=e.to_mesh(); st=max(1,len(me.vertices)//1500); pts+=[e.matrix_world@me.vertices[i].co for i in range(0,len(me.vertices),st)]; e.to_mesh_clear()
        m=bpy.data.materials.new("c"); m.use_nodes=True; b=m.node_tree.nodes["Principled BSDF"]; v=o.get("v",.8); b.inputs["Base Color"].default_value=(v,v,v,1); b.inputs["Roughness"].default_value=.42; o.data.materials.clear(); o.data.materials.append(m)
    cam=bpy.data.cameras.new("cam"); cam.lens=persp; c=bpy.data.objects.new("cam",cam); sc.collection.objects.link(c); sc.camera=c
    D=Vector(d).normalized(); q=(-D).to_track_quat("-Z","Y"); c.rotation_mode="QUATERNION"; c.rotation_quaternion=q; inv=q.inverted(); P=[inv@p for p in pts]; k=cam.sensor_width/2/cam.lens
    x0,x1=min(p.x for p in P),max(p.x for p in P); y0,y1=min(p.y for p in P),max(p.y for p in P); cx,cy=(x0+x1)/2,(y0+y1)/2; dist=1
    for _ in range(4):
        dist=max(p.z+max(abs(p.x-cx),abs(p.y-cy))*pad/k for p in P); u=[((p.x-cx)/(dist-p.z),(p.y-cy)/(dist-p.z)) for p in P]; mx=(max(a for a,_ in u)+min(a for a,_ in u))/2; my=(max(b for _,b in u)+min(b for _,b in u))/2; zz=dist-sum(p.z for p in P)/len(P); cx+=mx*zz; cy+=my*zz
    c.location=q@Vector((cx,cy,dist)); size=dist*k*2; ctr=q@Vector((cx,cy,sum(p.z for p in P)/len(P)))
    def lamp(v,e,s):
        L=bpy.data.lights.new("l","AREA"); L.energy=e*size*size; L.size=s*size; o=bpy.data.objects.new("l",L); sc.collection.objects.link(o); w=q@Vector(v)*size; o.location=ctr+w; o.rotation_mode="QUATERNION"; o.rotation_quaternion=(-w).to_track_quat("-Z","Y")
    lamp((-1.1,1.2,.9),34,.5); lamp((1.5,.1,.5),7,1.2); lamp((.6,.8,-1.4),20,.8)
    w=sc.world or bpy.data.worlds.new("w"); sc.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(.05,.05,.05,1)
    vl=bpy.context.view_layer; vl.material_override=None; sc.cycles.samples=48; sc.render.filepath=f"{OUT}/{name}_c.png"; bpy.ops.render.render(write_still=True)
    zs=[dist-p.z for p in P]; sc.cycles.samples=4; sc.cycles.use_denoising=False
    vl.material_override=emit("nor"); sc.render.filepath=f"{OUT}/{name}_n.png"; bpy.ops.render.render(write_still=True)
    vl.material_override=emit("dep",min(zs)-.05,max(zs)+.05); sc.render.filepath=f"{OUT}/{name}_d.png"; bpy.ops.render.render(write_still=True); sc.cycles.use_denoising=True
setup()
for n in (ONLY or list(S)):
    try: go(n); print("DONE",n)
    except Exception as e:
        import traceback; traceback.print_exc(); print("FAIL",n,e)
