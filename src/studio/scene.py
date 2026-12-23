# usage: blender -b --factory-startup -P shoot.py -- job.json
import bpy, sys, math, bmesh, json
from mathutils import Vector
J = json.load(open(sys.argv[sys.argv.index('--') + 1]))
def lin(h):
    c = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]; return [x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c]
def run(j):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; dark = j.get('dark', False)
    def mat(n, col, met=0.0, rough=.4, spec=.5):
        m = bpy.data.materials.new(n); m.use_nodes = True; p = m.node_tree.nodes['Principled BSDF']
        p.inputs['Base Color'].default_value = (*col, 1); p.inputs['Metallic'].default_value = met; p.inputs['Roughness'].default_value = rough; p.inputs['Specular IOR Level'].default_value = spec; return m
    def screen(path):
        m = mat('s', (0, 0, 0), 0, .16, .22); t = m.node_tree; i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(path); i.extension = 'EXTEND'; p = t.nodes['Principled BSDF']; t.links.new(i.outputs['Color'], p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value = j.get('em', 1.0); return m
    def ring(w, h, r, n=14):
        out = []
        for cx, cy, s in ((w/2-r, h/2-r, 0), (-w/2+r, h/2-r, 90), (-w/2+r, -h/2+r, 180), (w/2-r, -h/2+r, 270)):
            for k in range(n + 1): t = math.radians(s + 90*k/n); out.append((cx + r*math.cos(t), cy + r*math.sin(t)))
        return out
    def obj(n, me, m, parent=None):
        o = bpy.data.objects.new(n, me); sc.collection.objects.link(o); o.data.materials.append(m); o.parent = parent; return o
    def slab(w, h, t, r, b, m, parent=None, loc=(0, 0, 0)):
        bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, y, 0)) for x, y in ring(w, h, r)]); e = bmesh.ops.extrude_face_region(bm, geom=[f])
        bmesh.ops.translate(bm, verts=[v for v in e['geom'] if isinstance(v, bmesh.types.BMVert)], vec=(0, 0, t)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); o = obj('s', me, m, parent); o.location = loc
        if b: d = o.modifiers.new('b', 'BEVEL'); d.width = b; d.segments = 5; d.limit_method = 'ANGLE'; d.angle_limit = math.radians(50); d.harden_normals = True
        for p in me.polygons: p.use_smooth = True
        me.set_sharp_from_angle(angle=math.radians(40)); return o
    def face(w, h, r, m, parent, loc):
        me = bpy.data.meshes.new('f'); pts = ring(w, h, r, 20); me.from_pydata([(x, y, 0) for x, y in pts], [], [list(range(len(pts)))]); uv = me.uv_layers.new()
        for l in me.loops: x, y = pts[l.vertex_index]; uv.data[l.index].uv = (x/w + .5, y/h + .5)
        o = obj('f', me, m, parent); o.location = loc; return o
    def empty(loc, rot, parent=None):
        o = bpy.data.objects.new('e', None); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = [math.radians(x) for x in rot]; o.parent = parent; return o
    alu = mat('alu', (.12, .125, .135) if dark else (.62, .635, .655), 1, .34); key = mat('key', (.012, .012, .014), 0, .5); well = mat('well', (.02, .02, .023), 0, .6); glass = mat('glass', (.003, .003, .004), 0, .08); pad = mat('pad', (.10, .105, .115) if dark else (.56, .575, .6), 1, .28); gap = mat('gap', (.05, .05, .055), 0, .7); ti = mat('ti', (.16, .16, .17) if dark else (.42, .42, .43), 1, .26)
    def laptop(d):
        L = empty((*d['at'], 0), (0, 0, d['rz'])); BT = .135; u = .1925; ks = .168
        slab(3.13, 2.21, .115, .14, .03, alu, L, (0, 0, .02)); slab(2.74, 1.13, .004, .05, 0, well, L, (0, .36, BT - .003)); x0 = -2.695/2
        for y, ws, h in ((.865, [1]*14, .09), (.715, [1]*14, ks), (.5225, [1.25] + [1]*12 + [.75], ks), (.33, [1.5] + [1]*11 + [1.5], ks), (.1375, [2] + [1]*10 + [2], ks), (-.055, [1, 1, 1, 1.25, 5, 1.25, 1, 1, 1, .5], ks)):
            x = x0; f = 14/sum(ws)
            for w in ws: slab(w*f*u - (u - ks), h, .016, .024, .006, key, L, (x + w*f*u/2, y, BT + .001)); x += w*f*u
        slab(1.36, .8, .002, .055, 0, gap, L, (0, -.63, BT - .0012)); slab(1.35, .79, .003, .05, .001, pad, L, (0, -.63, BT - .0012))
        hin = bpy.data.meshes.new('h'); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=32, radius1=.042, radius2=.042, depth=2.5); bm.to_mesh(hin); bm.free(); ho = obj('h', hin, key, L); ho.rotation_euler = (0, math.pi/2, 0); ho.location = (0, 1.075, BT - .005)
        D = empty((0, 1.085, BT + .01), (d.get('lid', 72), 0, 0), L); lh = 2.1; slab(3.13, lh, .045, .14, .016, alu, D, (0, lh/2, -.045)); face(3.085, lh - .045, .125, glass, D, (0, lh/2, .0008)); face(2.98, 1.8625, .045, screen(d['tex']), D, (0, lh - .06 - 1.8625/2, .0016))
    def phone(d):
        Q = empty((d['at'][0], d['at'][1], d.get('z', 0)), (0, 0, d['rz'])); P = empty((0, 0, .748), (d.get('tilt', 84), 0, 0), Q)
        slab(.725, 1.495, .08, .125, .024, ti, P, (0, 0, -.08)); face(.70, 1.47, .115, glass, P, (0, 0, .0008)); face(.668, 1.4456, .1, screen(d['tex']), P, (0, 0, .0016)); face(.19, .054, .027, glass, P, (0, .665, .0024)); slab(.012, .16, .03, .005, .002, ti, P, (.366, .28, -.055))
    blk = mat('blk', (.05, .055, .068), .3, .34); org = mat('org', lin('#ff4a22'), 0, .36); op = org.node_tree.nodes['Principled BSDF']; op.inputs['Emission Color'].default_value = (*lin('#ff4a22'), 1); op.inputs['Emission Strength'].default_value = .42
    def bar(d):
        w, l, h = d['size']; E = empty((*d['at'], d.get('z', 0)), (d.get('rx', 0), d.get('ry', 0), d.get('rz', 0)), pivot)
        only.objects.link(slab(w, l, h, min(.07, w*.4, l*.4), min(.045, h*.3), org if d.get('lit') else blk, E))
    pivot = empty((0, 0, 0), (0, 0, j.get('turn', 0))); only = bpy.data.collections.new('only')  # the lamps light the bars and do not shine in the floor
    for d in j['dev']: {'l': laptop, 'p': phone, 'b': bar}[d['k']](d)
    def area(loc, size, e, col=(1, 1, 1), at=(0, 0, .8), sy=None):
        l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.size = size; l.color = col
        if sy: l.shape = 'RECTANGLE'; l.size_y = sy
        o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = loc
        if j.get('link'): o.light_linking.receiver_collection = only
        o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']
    back = j.get('back')
    if back:  # seamless studio paper in a brand colour
        R, yb = 2.6, j.get('yb', 4.2); prof = [(-30, 0), (yb - R, 0)] + [(yb - R + R*math.sin(t*math.pi/2/24), R - R*math.cos(t*math.pi/2/24)) for t in range(1, 25)] + [(yb, 30)]
        me = bpy.data.meshes.new('cyc'); n = len(prof); me.from_pydata([(-40, y, z) for y, z in prof] + [(40, y, z) for y, z in prof], [], [(i, n + i, n + i + 1, i + 1) for i in range(n - 1)]); [setattr(p, 'use_smooth', True) for p in me.polygons]; obj('cyc', me, mat('cyc', lin(back), 0, j.get('br', .75), .25))
    else:
        pm = bpy.data.meshes.new('fl'); pm.from_pydata([(-60, -40, 0), (60, -40, 0), (60, 60, 0), (-60, 60, 0)], [], [(0, 1, 2, 3)]); fo = obj('fl', pm, mat('fl', (.006, .007, .010) if dark else (.8, .8, .8), 0, .22 if dark else .6)); fo.is_shadow_catcher = not dark
    if dark:
        bg.inputs[0].default_value = (.004, .005, .008, 1); bg.inputs[1].default_value = 1
        area((-5, 3.5, 3.2), 1.0, 260, (.75, .85, 1), (0, .6, .7), 5); area((5.2, 2.8, 2.4), .8, 230, (1, .42, .22), (.8, .2, .7), 4); area((0, -1, 6), 5, 60, (.85, .9, 1))
        if j.get('link'): area((-4.5, -6.5, 1.5), 3.4, 420, (.72, .82, 1), (0, 0, .2)); area((5, -5, 1.2), 2.2, 130, (1, .5, .3), (0, 0, .2))
    else:
        bg.inputs[0].default_value = (.93, .95, 1, 1); bg.inputs[1].default_value = j.get('amb', .55); g = j.get('g', 1)
        area((-4.5, -2.5, 6), j.get('soft', 5), 330*g, (1, .985, .96)); area((5, 1, 4), 3, 120*g, (.92, .96, 1)); area((0, 3 if back else 5, 5), 5, 150*g)
    cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co; loc, tgt = Vector(j['cam']), Vector(j['to']); cam.lens = j['mm']
    co.location = loc; co.rotation_euler = (tgt - loc).to_track_quat('-Z', 'Y').to_euler(); cam.dof.use_dof = True; cam.dof.focus_distance = (Vector(j.get('focus', j['to'])) - loc).length; cam.dof.aperture_fstop = j.get('f', 5.6); cam.shift_x = j.get('sx', 0); cam.shift_y = j.get('sy', 0)
    sc.render.engine = 'CYCLES'; pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'OPTIX'; pr.get_devices()
    for d in pr.devices: d.use = d.type == 'OPTIX'
    sc.cycles.device = 'GPU'; sc.cycles.samples = j.get('s', 128); sc.cycles.use_denoising = True; sc.cycles.denoiser = 'OPENIMAGEDENOISE'; sc.view_settings.view_transform = 'Standard'
    tr = not dark and not back; sc.render.film_transparent = tr; sc.render.resolution_x, sc.render.resolution_y = j['size']; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA' if tr else 'RGB'; sc.render.filepath = j['out']; bpy.ops.render.render(write_still=True)
for j in J: run(j)
