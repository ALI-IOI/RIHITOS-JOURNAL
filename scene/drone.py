"""Builds the quadcopter (assets/drone.glb). An original airframe, not a model of any product. Run:
   blender --background --factory-startup --python scene/drone.py -- assets/drone.glb
Nose is +Y, up is +Z. Prop0..Prop3 and Gimbal are separate nodes so the page can move them."""
import bpy, bmesh, math, sys
from mathutils import Matrix, Vector
OUT = sys.argv[sys.argv.index("--") + 1]
bpy.ops.wm.read_factory_settings(use_empty=True)
TAU = math.tau; T = Matrix.Translation; R = Matrix.Rotation
def mat(name, rgb, metal, rough):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Metallic"].default_value = metal; b.inputs["Roughness"].default_value = rough; return m
SHELL = mat("Shell", (.62, .66, .69), .1, .45); CARBON = mat("Carbon", (.03, .034, .04), .3, .5)
ORANGE = mat("Orange", (1, .19, .01), .0, .4); STEEL = mat("Steel", (.5, .53, .56), 1, .3); GLASS = mat("Glass", (.02, .05, .08), .6, .08); LAMP = mat("Lamp", (.3, .65, 1), 0, .3)
class Part:
    def __init__(s): s.bm = bmesh.new()
    def box(s, x, y, z, M=Matrix(), bevel=.03, taper=1):
        t = bmesh.new(); bmesh.ops.create_cube(t, size=1)
        for v in t.verts: k = taper if v.co.z > 0 else 1; v.co = Vector((v.co.x * x * k, v.co.y * y * k, v.co.z * z))
        if bevel: bmesh.ops.bevel(t, geom=t.edges[:], offset=bevel, segments=2, profile=.6, affect='EDGES')
        t.transform(M); s.join(t)
    def cyl(s, r, h, M=Matrix(), n=24, r2=None, bevel=.0):
        t = bmesh.new(); bmesh.ops.create_cone(t, cap_ends=True, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h)
        if bevel: bmesh.ops.bevel(t, geom=[e for e in t.edges if len(e.link_faces) == 2 and any(len(f.verts) > 4 for f in e.link_faces)], offset=bevel, segments=2, profile=.6, affect='EDGES')
        t.transform(M); s.join(t)
    def tube(s, a, b, r, n=10):
        d = Vector(b) - Vector(a); s.cyl(r, d.length, T((Vector(a) + Vector(b)) / 2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4(), n)
    def join(s, t):
        m = bpy.data.meshes.new("t"); t.to_mesh(m); t.free(); s.bm.from_mesh(m); bpy.data.meshes.remove(m)
    def done(s, name, m, parent=None):
        bmesh.ops.recalc_face_normals(s.bm, faces=s.bm.faces)
        me = bpy.data.meshes.new(name); s.bm.to_mesh(me); s.bm.free(); me.materials.append(m)
        o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); o.parent = parent
        bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35)); o.select_set(False); return o
def node(name, loc=(0, 0, 0)):
    e = bpy.data.objects.new(name, None); e.location = loc; bpy.context.collection.objects.link(e); return e
MOTORS = [(1.45, 1.25), (-1.45, 1.25), (-1.45, -1.25), (1.45, -1.25)]

p = Part(); p.box(.92, 1.7, .30, T((0, 0, .02)), .09, .82); p.box(.62, .52, .22, T((0, .92, -.01)), .08, .75); p.done("Hull", SHELL)
p = Part(); p.box(.60, 1.02, .22, T((0, -.12, .24)), .05, .9)
for y in (-.42, -.27, -.12, .03): p.box(.44, .05, .03, T((0, y, .355)), 0)
for sx in (-1, 1):
    p.box(.05, .9, .12, T((sx * .47, -.05, .0)), .015)
for x, y in MOTORS:                                            # arms: a tapered spar and a brace
    a = math.atan2(y, x); d = math.hypot(x, y)
    p.box(d - .30, .15, .10, R(a, 4, 'Z') @ T((d / 2 + .05, 0, .03)), .025)
    p.tube((x * .28, y * .55, -.10), (x * .82, y * .84, -.0), .028)
    p.cyl(.20, .06, T((x, y, -.02)), 24)
for sx in (-1, 1):                                             # skids
    p.tube((sx * .62, -.85, -.62), (sx * .62, .80, -.62), .035, 12)
    for y in (-.5, .45): p.tube((sx * .34, y, -.10), (sx * .62, y, -.62), .03)
p.done("Frame", CARBON)
p = Part()
for x, y in MOTORS:
    p.cyl(.15, .20, T((x, y, .12)), 28, bevel=.02); p.cyl(.165, .03, T((x, y, .09)), 28); p.cyl(.035, .12, T((x, y, .27)), 12)
for sx in (-1, 1): p.cyl(.022, .02, T((sx * .3, .6, .19)), 8)
p.cyl(.19, .06, T((0, -.62, .30)), 28, bevel=.015)
p.done("Motors", STEEL)
p = Part()
for x, y in MOTORS[:2]: p.cyl(.205, .025, T((x, y, .02)), 24)
p.box(.10, .62, .02, T((0, .55, .185)), 0); p.box(.36, .06, .06, T((0, -.86, .06)), .015)
for sx in (-1, 1): p.box(.012, .5, .05, T((sx * .505, -.05, .0)), 0); p.cyl(.05, .06, T((sx * .62, .80, -.62)) @ R(math.pi / 2, 4, 'X'), 12)
p.done("Marks", ORANGE)
p = Part()
for sx in (-1, 1): p.tube((sx * .26, -.80, .10), (sx * .42, -1.02, .62), .016, 8); p.cyl(.03, .10, T((sx * .43, -1.03, .66)) @ R(.35, 4, 'X'), 8)
p.done("Antennas", CARBON)
p = Part()
for i, (x, y) in enumerate(MOTORS): p.cyl(.035, .03, T((x * 1.09, y * 1.09, .02)), 10)
for sx in (-1, 1): p.box(.16, .02, .035, T((sx * .16, 1.185, .04)), .008)
p.done("Lamps", LAMP)
g = node("Gimbal", (0, 1.02, -.24))
p = Part(); p.box(.06, .10, .22, T((-.17, 0, .0)), .015); p.box(.34, .10, .05, T((0, 0, .11)), .015); p.box(.24, .26, .22, T((0, .03, -.03)), .04); p.done("GimbalBody", CARBON, g)
p = Part(); p.cyl(.085, .08, T((0, .18, -.03)) @ R(-math.pi / 2, 4, 'X'), 24, bevel=.01); p.done("Lens", GLASS, g)
for i, (x, y) in enumerate(MOTORS):                            # two twisted blades each; diagonal pairs share a direction
    e = node(f"Prop{i}", (x, y, .33)); hand = 1 if i % 2 == 0 else -1; bm = bmesh.new()
    for s in (0, 1):
        prev = None; M = R(math.pi * s, 4, 'Z')
        for k in range(13):
            t = k / 12; r = .05 + t * .88; ch = .035 + .085 * math.sin(math.pi * min(1, t * 1.15 + .08)) ** .8 * (1 - .35 * t); tw = hand * math.radians(24 - 15 * t)
            c = [bm.verts.new(M @ Vector((r, math.cos(tw) * d * ch - .02 * hand * t, math.sin(tw) * d * ch + z))) for d, z in ((-1, 0), (0, .014), (1, 0), (0, -.006))]
            if prev:
                for q in range(4): bm.faces.new((prev[q], prev[(q + 1) % 4], c[(q + 1) % 4], c[q]))
            else: bm.faces.new(c)
            prev = c
        bm.faces.new(prev)
    p = Part(); p.bm.free(); p.bm = bm; p.cyl(.06, .06, T((0, 0, .01)), 16, r2=.035); p.done(f"Blade{i}", CARBON if i > 1 else ORANGE, e)
print("VERTS", sum(len(o.data.vertices) for o in bpy.data.objects if o.type == 'MESH'))
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_apply=True, export_texcoords=False, export_animations=False)
