import bpy
import bmesh
import math
import os
from mathutils import Vector

glb_in  = r"c:\Users\yuze2\Documents\antigravity\keen-maxwell\assets\models\oil-well-opt.glb"
# Always import from the original clean titanium base texture source if available, else current opt.glb
# Wait: oil-well-opt.glb already has our titanium texture on Material_0!
# Let's make sure we extract from a clean backup if needed, or read Base+Beam from oil-well-opt.glb
glb_out = r"c:\Users\yuze2\Documents\antigravity\keen-maxwell\assets\models\oil-well-rigged.glb"

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb_in)

meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
assert len(meshes) >= 1, "No mesh found in GLB!"

# Rejoin all mesh parts into one clean working mesh in world space
bpy.ops.object.select_all(action='DESELECT')
for m in meshes:
    m.select_set(True)
bpy.context.view_layer.objects.active = meshes[0]
if len(meshes) > 1:
    bpy.ops.object.join()

obj = bpy.context.view_layer.objects.active
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

# Center precisely
verts_world = [obj.matrix_world @ v.co for v in obj.data.vertices]
min_v = Vector((min(v.x for v in verts_world), min(v.y for v in verts_world), min(v.z for v in verts_world)))
max_v = Vector((max(v.x for v in verts_world), max(v.y for v in verts_world), max(v.z for v in verts_world)))
ctr = 0.5 * (min_v + max_v)
for v in obj.data.vertices:
    v.co.x -= ctr.x
    v.co.y -= ctr.y
    v.co.z -= ctr.z
obj.data.update()

# Crisp machined materials
def make_metal_mat(name, color, metallic=0.82, roughness=0.30):
    mat = bpy.data.materials.get(name) or bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    return mat

mat_titanium = make_metal_mat("RigTitanium", (0.76, 0.81, 0.87), metallic=0.85, roughness=0.28)
mat_gunmetal = make_metal_mat("RigGunmetal", (0.18, 0.23, 0.30), metallic=0.78, roughness=0.36)
mat_chrome   = make_metal_mat("RigChrome",   (0.88, 0.92, 0.96), metallic=0.95, roughness=0.16)

# Classify faces from original Material_0 ONLY (ignoring previously added cylinders/boxes so we rebuild them fresh & cleaner!)
mat0_idx = 0
for i, m in enumerate(obj.data.materials):
    if m and m.name.startswith("Material_0"):
        mat0_idx = i
        break

bm_src = bmesh.new()
bm_src.from_mesh(obj.data)
bm_src.faces.ensure_lookup_table()

part_faces = {0: [], 1: []}
discarded = 0

for f in bm_src.faces:
    if f.material_index != mat0_idx:
        discarded += 1
        continue
    c = f.calc_center_median()
    x, y, z = c.x, c.y, c.z

    # Filter out extreme needle-like decimation spike triangles anywhere on the beam/horsehead!
    elens = [e.calc_length() for e in f.edges]
    max_e = max(elens)
    min_e = max(min(elens), 1e-6)
    area = max(f.calc_area(), 1e-9)
    perim = sum(elens)
    # Any ultra-thin needle spike (long edge > 0.032 AND aspect ratio > 11 or compactness > 200)
    if max_e > 0.032 and (max_e / min_e > 11.0 or (perim * perim) / area > 200.0):
        discarded += 1
        continue

    # Discard ALL bumpy/notched Meshy horsehead & walking beam faces -> we replace the ENTIRE Beam with a welded sculpted horsehead + hollow X-cross steel truss beam!
    if (x < -0.52 and z > 0.12) or (-0.54 <= x <= 0.44 and z > 0.415) or (0.27 <= x <= 0.44 and z > 0.335):
        discarded += 1
        continue
    # Discard old thin torn bridle/rod sliver
    if -0.77 <= x <= -0.65 and -0.25 <= z <= 0.16:
        discarded += 1
        continue
    # Discard old torn pitman sliver
    if 0.30 <= x <= 0.41 and 0.135 < z <= 0.335:
        discarded += 1
        continue
    # Discard jagged outer counterweight crank plates -> replaced with smooth curved beveled counterweights!
    if (((x - 0.36)**2 + (z + 0.02)**2 < 0.235**2) or ((x - 0.30)**2 + (z - 0.04)**2 < 0.145**2)) and x > 0.17 and x < 0.56 and z > -0.265 and (z > -0.165 or x > 0.29) and abs(y) > 0.040:
        discarded += 1
        continue

    part_faces[0].append(f.index)

print(f"Clean faces: Base={len(part_faces[0])}, Beam={len(part_faces[1])}, Replaced/Pruned={discarded}")

def build_submesh(name, face_indices, pivot):
    me = obj.data.copy()
    sub = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(sub)

    bm = bmesh.new()
    bm.from_mesh(me)
    bm.faces.ensure_lookup_table()
    keep = set(face_indices)
    del_faces = [f for f in bm.faces if f.index not in keep]
    bmesh.ops.delete(bm, geom=del_faces, context='FACES')
    loose_v = [v for v in bm.verts if not v.link_faces]
    if loose_v:
        bmesh.ops.delete(bm, geom=loose_v, context='VERTS')
    if pivot.length > 0:
        bmesh.ops.translate(bm, verts=bm.verts, vec=-pivot)
    bm.to_mesh(me)
    bm.free()
    sub.location = pivot
    return sub

PIV_BEAM  = Vector((-0.16, 0.0, 0.422))
PIV_CRANK = Vector((0.36,  0.0, -0.02))
PIV_PIT   = Vector((0.345, 0.0, 0.340))

obj_base = build_submesh("Base", part_faces[0], Vector((0, 0, 0)))
me_beam_empty = bpy.data.meshes.new("BeamEmptyMesh")
obj_beam = bpy.data.objects.new("Beam", me_beam_empty)
bpy.context.collection.objects.link(obj_beam)
obj_beam.location = PIV_BEAM

bpy.data.objects.remove(obj, do_unlink=True)
bm_src.free()

def shade_smooth_bevel(o, bevel_w=0.004, segs=3):
    if bevel_w > 0:
        mod = o.modifiers.new("Bevel", 'BEVEL')
        mod.width = bevel_w
        mod.segments = segs
        mod.limit_method = 'ANGLE'
        mod.angle_limit = math.radians(32)
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.modifier_apply(modifier=mod.name)
    for p in o.data.polygons:
        p.use_smooth = True

def add_cylinder(name, parent, loc_local, radius, depth, rot_euler, mat, bevel_w=0.003):
    bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=radius, depth=depth, location=(0,0,0), rotation=rot_euler)
    c = bpy.context.active_object
    c.name = name
    c.data.materials.append(mat)
    shade_smooth_bevel(c, bevel_w=bevel_w, segs=3)
    c.parent = parent
    c.location = loc_local
    return c

def add_box(name, parent, loc_local, scale_xyz, mat, bevel_w=0.004):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0,0,0))
    b = bpy.context.active_object
    b.name = name
    b.scale = scale_xyz
    bpy.ops.object.transform_apply(scale=True)
    b.data.materials.append(mat)
    shade_smooth_bevel(b, bevel_w=bevel_w, segs=3)
    b.parent = parent
    b.location = loc_local
    return b

def make_curved_counterweight(name, parent, y_offset, mat_arm, mat_weight):
    """Build a smooth, curved, beveled industrial pumpjack crank arm + teardrop counterweight plate."""
    # 1. Curved oval/teardrop crank arm (extruded 2D smooth profile with heavy bevel!)
    bm = bmesh.new()
    pts = []
    # Smooth stadium/teardrop contour in X-Z plane centered at crank pivot (0, 0)
    # Extends from x = -0.17 (heavy counterweight bulb, r=0.105) to x = +0.13 (crank pin end, r=0.048)
    n_arc = 24
    for i in range(n_arc):
        a = math.pi * 0.5 + (i / (n_arc - 1)) * math.pi
        pts.append(Vector((-0.075 + math.cos(a) * 0.115, 0.0, math.sin(a) * 0.105)))
    for i in range(n_arc):
        a = -math.pi * 0.5 + (i / (n_arc - 1)) * math.pi
        pts.append(Vector((0.085 + math.cos(a) * 0.052, 0.0, math.sin(a) * 0.052)))

    vs_front = [bm.verts.new(Vector((p.x, -0.016, p.z))) for p in pts]
    vs_back  = [bm.verts.new(Vector((p.x, +0.016, p.z))) for p in pts]
    bm.faces.new(vs_front)
    bm.faces.new(list(reversed(vs_back)))
    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([vs_front[i], vs_front[j], vs_back[j], vs_back[i]])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(me)
    bm.free()
    arm = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(arm)
    arm.data.materials.append(mat_arm)
    shade_smooth_bevel(arm, bevel_w=0.006, segs=3)
    arm.parent = parent
    arm.location = Vector((0, y_offset, 0))

    # 2. Curved platinum counterweight crescent bolted to the heavy tail of the crank arm
    bm2 = bmesh.new()
    pts2 = []
    for i in range(20):
        a = math.radians(105) + (i / 19.0) * math.radians(150)
        pts2.append(Vector((-0.070 + math.cos(a) * 0.132, 0.0, math.sin(a) * 0.122)))
    for i in range(20):
        a = math.radians(255) - (i / 19.0) * math.radians(150)
        pts2.append(Vector((-0.070 + math.cos(a) * 0.075, 0.0, math.sin(a) * 0.068)))
    vf2 = [bm2.verts.new(Vector((p.x, -0.022, p.z))) for p in pts2]
    vb2 = [bm2.verts.new(Vector((p.x, +0.022, p.z))) for p in pts2]
    bm2.faces.new(vf2)
    bm2.faces.new(list(reversed(vb2)))
    n2 = len(pts2)
    for i in range(n2):
        j = (i + 1) % n2
        bm2.faces.new([vf2[i], vf2[j], vb2[j], vb2[i]])
    bmesh.ops.recalc_face_normals(bm2, faces=bm2.faces)
    me2 = bpy.data.meshes.new(name + "_CWMesh")
    bm2.to_mesh(me2)
    bm2.free()
    cw = bpy.data.objects.new(name + "_CW", me2)
    bpy.context.collection.objects.link(cw)
    cw.data.materials.append(mat_weight)
    shade_smooth_bevel(cw, bevel_w=0.007, segs=3)
    cw.parent = parent
    cw.location = Vector((0, y_offset, 0))

# 1. Samson Post Saddle Bearing (flush, beveled, clean — doesn't stick out awkwardly!)
add_cylinder("SaddlePin", obj_base, PIV_BEAM, radius=0.022, depth=0.145, rot_euler=(math.pi/2, 0, 0), mat=mat_titanium, bevel_w=0.004)
add_cylinder("SaddleCollar", obj_beam, Vector((0, 0, 0)), radius=0.032, depth=0.115, rot_euler=(math.pi/2, 0, 0), mat=mat_gunmetal, bevel_w=0.004)

# 1b. Smooth Sculpted CNC-Machined Curved Horsehead (replaces bumpy/notched Meshy horsehead!)
def make_sculpted_horsehead(parent, piv_beam, mat_face, mat_body):
    # High-poly curved CNC horsehead with deeply INDENTED side pockets + raised outer steel rim + internal radial ribs!
    bm = bmesh.new()
    R_arc = 0.555
    n_arc = 44
    pts = []
    for i in range(n_arc):
        a = math.radians(-27.0) + (i / (n_arc - 1)) * math.radians(52.0)
        pts.append(Vector((-R_arc * math.cos(a), 0.0, R_arc * math.sin(a))))
    pts.append(Vector((-0.345, 0.0, 0.122)))
    pts.append(Vector((-0.345, 0.0, 0.002)))

    half_y = 0.048
    vf = [bm.verts.new(Vector((p.x, -half_y, p.z))) for p in pts]
    vb = [bm.verts.new(Vector((p.x, +half_y, p.z))) for p in pts]
    f_front = bm.faces.new(vf)
    f_back  = bm.faces.new(list(reversed(vb)))
    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([vf[i], vf[j], vb[j], vb[i]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    # INDENT BOTH SIDE FACES INWARD (18mm deep recessed pocket with thick raised curved steel rim flange!)
    bmesh.ops.inset_individual(
        bm,
        faces=[f_front, f_back],
        thickness=0.024,
        depth=-0.018,
        use_even_offset=True,
    )
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    me = bpy.data.meshes.new("Horsehead_Mesh")
    bm.to_mesh(me)
    bm.free()
    hh = bpy.data.objects.new("Horsehead", me)
    bpy.context.collection.objects.link(hh)
    hh.data.materials.append(mat_face)
    shade_smooth_bevel(hh, bevel_w=0.0055, segs=3)
    hh.parent = parent
    hh.location = Vector((0, 0, 0))

    # Internal radial forged steel reinforcing ribs & recessed bolts inside BOTH indented side pockets
    for side, y_in in [("L", -0.032), ("R", +0.032)]:
        for rib_ang, rib_tag in [(math.radians(-14), "Bot"), (math.radians(10), "Top")]:
            bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0))
            rib = bpy.context.active_object
            rib.name = f"HH_Rib_{side}_{rib_tag}"
            rib.scale = (0.145, 0.014, 0.013)
            bpy.ops.object.transform_apply(scale=True)
            rib.data.materials.append(mat_body)
            shade_smooth_bevel(rib, bevel_w=0.002, segs=2)
            rib.parent = parent
            rib.location = Vector((-0.465, y_in, 0.062 + math.sin(rib_ang) * 0.09))
            rib.rotation_euler = (0.0, -rib_ang, 0.0)
        # 2 machined chrome flange bolts sitting neatly inside the indented side pocket
        for bx, bz in [(-0.49, 0.14), (-0.49, -0.02)]:
            add_cylinder(f"HH_PocketBolt_{side}_{int((bz+1)*100)}", parent, Vector((bx, y_in + (0.006 if y_in > 0 else -0.006), bz)), radius=0.0065, depth=0.012, rot_euler=(math.pi/2, 0, 0), mat=mat_chrome, bevel_w=0.0015)

    # Solid forged Steel Weld Block + Gusset Flanges welding the horsehead seamlessly onto the X-cross steel truss!
    add_box("HH_WeldBlock", parent, Vector((-0.365, 0.0, 0.062)), (0.068, 0.104, 0.128), mat_body, bevel_w=0.004)
    # Upper & lower welded gusset caps locking into top/bottom chords
    add_box("HH_WeldCapTop", parent, Vector((-0.355, 0.0, 0.122)), (0.088, 0.108, 0.018), mat_face, bevel_w=0.003)
    add_box("HH_WeldCapBot", parent, Vector((-0.355, 0.0, 0.004)), (0.088, 0.108, 0.018), mat_face, bevel_w=0.003)
    # 4 machined weld bolts on each side of the flange collar
    for side, yoff in [("L", -0.054), ("R", +0.054)]:
        for bz in [0.028, 0.096]:
            add_cylinder(f"WeldBolt_{side}_{int(bz*100)}", parent, Vector((-0.365, yoff, bz)), radius=0.007, depth=0.014, rot_euler=(math.pi/2, 0, 0), mat=mat_chrome, bevel_w=0.0015)

    # HOLLOW X-CROSS STEEL BRIDGE-TRUSS WALKING BEAM (replaces plastic-wrapped Meshy beam!)
    # Runs from horsehead weld (-0.375) across Samson pivot (0.0) to equalizer tail (+0.525)
    # Local Z spans z_bot = 0.010 to z_top = 0.114 (open hollow interior between y = -0.044 and +0.044!)
    beam_len = 0.905
    beam_cx = 0.075
    z_top = 0.114
    z_bot = 0.010
    z_mid = 0.5 * (z_top + z_bot)
    bay_h = z_top - z_bot

    # Heavy upper & lower structural flange rails (left & right chords so interior is truly HOLLOW!)
    for side, yoff in [("L", -0.040), ("R", +0.040)]:
        add_box(f"ChordTop_{side}", parent, Vector((beam_cx, yoff, z_top)), (beam_len, 0.018, 0.016), mat_body, bevel_w=0.0025)
        add_box(f"ChordBot_{side}", parent, Vector((beam_cx, yoff, z_bot)), (beam_len, 0.018, 0.016), mat_body, bevel_w=0.0025)

    # Top & bottom cross-ties at each bay + vertical posts + diagonal X-CROSS steel bracing bars!
    bays = [-0.365, -0.220, -0.075, 0.075, 0.225, 0.375, 0.515]
    for bi, bx in enumerate(bays):
        # Cross ties top & bottom
        add_box(f"TieTop_{bi}", parent, Vector((bx, 0.0, z_top)), (0.016, 0.094, 0.015), mat_face, bevel_w=0.002)
        add_box(f"TieBot_{bi}", parent, Vector((bx, 0.0, z_bot)), (0.016, 0.094, 0.015), mat_face, bevel_w=0.002)
        # Vertical side posts
        for side, yoff in [("L", -0.040), ("R", +0.040)]:
            add_box(f"Post_{bi}_{side}", parent, Vector((bx, yoff, z_mid)), (0.014, 0.015, bay_h), mat_body, bevel_w=0.002)

    # Diagonal X-CROSS truss bars in every single bay on BOTH left & right sides (true hollow steel bridge beam!)
    for bi in range(len(bays) - 1):
        x0, x1 = bays[bi], bays[bi + 1]
        dx = x1 - x0
        dz = bay_h
        diag_len = math.hypot(dx, dz)
        ang = math.atan2(dz, dx)
        mx = 0.5 * (x0 + x1)
        for side, yoff in [("L", -0.040), ("R", +0.040)]:
            for sign, tag in [(+1, "A"), (-1, "B")]:
                bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0))
                bar = bpy.context.active_object
                bar.name = f"XBrace_{bi}_{side}_{tag}"
                bar.scale = (diag_len, 0.011, 0.012)
                bpy.ops.object.transform_apply(scale=True)
                bar.data.materials.append(mat_face if tag == "A" else mat_body)
                shade_smooth_bevel(bar, bevel_w=0.0018, segs=2)
                bar.parent = parent
                bar.location = Vector((mx, yoff, z_mid))
                bar.rotation_euler = (0.0, sign * ang, 0.0)

    # Tail equalizer hanger bracket connecting beam tail (+0.505, 0, 0.010) cleanly down to EqualizerPin (+0.505, 0, -0.082)
    for side, yoff in [("L", -0.040), ("R", +0.040)]:
        add_box(f"TailBracket_{side}", parent, Vector((0.505, yoff, -0.036)), (0.032, 0.018, 0.095), mat_body, bevel_w=0.003)

make_sculpted_horsehead(obj_beam, PIV_BEAM, mat_titanium, mat_gunmetal)

# 2. Gearbox Shaft + Smooth Curved Beveled Counterweight Cranks!
add_cylinder("GearboxShaft", obj_base, PIV_CRANK, radius=0.026, depth=0.22, rot_euler=(math.pi/2, 0, 0), mat=mat_titanium, bevel_w=0.004)

me_crank = bpy.data.meshes.new("CrankMesh")
obj_crank = bpy.data.objects.new("Crank", me_crank)
bpy.context.collection.objects.link(obj_crank)
obj_crank.location = PIV_CRANK
make_curved_counterweight("CrankArm_L", obj_crank, -0.072, mat_gunmetal, mat_titanium)
make_curved_counterweight("CrankArm_R", obj_crank, +0.072, mat_gunmetal, mat_titanium)
add_cylinder("CrankHub", obj_crank, Vector((0, 0, 0)), radius=0.034, depth=0.19, rot_euler=(math.pi/2, 0, 0), mat=mat_gunmetal, bevel_w=0.004)
add_cylinder("CrankWristPin", obj_crank, Vector((0.085, 0, 0)), radius=0.016, depth=0.215, rot_euler=(math.pi/2, 0, 0), mat=mat_chrome, bevel_w=0.003)

# 3. Equalizer Bearing Pin at tail of Walking Beam
eq_local = PIV_PIT - PIV_BEAM
add_cylinder("EqualizerPin", obj_beam, eq_local, radius=0.020, depth=0.205, rot_euler=(math.pi/2, 0, 0), mat=mat_titanium, bevel_w=0.004)

# 4. Clean Solid Twin Machined Pitman Arms (object "Pitman" pivoted at PIV_PIT)
me_pit = bpy.data.meshes.new("PitmanMesh")
obj_pit = bpy.data.objects.new("Pitman", me_pit)
bpy.context.collection.objects.link(obj_pit)
obj_pit.location = PIV_PIT
for side, yoff in [("L", -0.094), ("R", 0.094)]:
    add_cylinder(f"PitmanRod_{side}", obj_pit, Vector((0, yoff, -0.19)), radius=0.013, depth=0.39, rot_euler=(0, 0, 0), mat=mat_gunmetal, bevel_w=0.002)
    add_cylinder(f"PitmanTop_{side}", obj_pit, Vector((0, yoff, 0.0)), radius=0.024, depth=0.024, rot_euler=(math.pi/2, 0, 0), mat=mat_titanium, bevel_w=0.004)
    add_cylinder(f"PitmanBot_{side}", obj_pit, Vector((0, yoff, -0.37)), radius=0.022, depth=0.024, rot_euler=(math.pi/2, 0, 0), mat=mat_titanium, bevel_w=0.004)

# 5. Clean Solid Bridle Cables + Carrier Bar + Deep Chrome Polished Rod (object "Rod")
me_rod = bpy.data.meshes.new("RodMesh")
obj_rod = bpy.data.objects.new("Rod", me_rod)
bpy.context.collection.objects.link(obj_rod)
obj_rod.location = Vector((0, 0, 0))
for side, yoff in [("L", -0.024), ("R", 0.024)]:
    add_cylinder(f"BridleCable_{side}", obj_rod, Vector((-0.692, yoff, 0.230)), radius=0.0055, depth=0.355, rot_euler=(0, 0, 0), mat=mat_titanium, bevel_w=0.001)
add_box("CarrierBar", obj_rod, Vector((-0.692, 0.0, 0.055)), (0.042, 0.088, 0.024), mat_gunmetal, bevel_w=0.004)
add_cylinder("PolishedRod", obj_rod, Vector((-0.692, 0.0, -0.20)), radius=0.011, depth=0.54, rot_euler=(0, 0, 0), mat=mat_chrome, bevel_w=0.002)

def join_children_into(parent_obj):
    children = [c for c in bpy.context.scene.objects if c.parent == parent_obj and c.type == 'MESH']
    if not children:
        return
    bpy.ops.object.select_all(action='DESELECT')
    if len(parent_obj.data.vertices) == 0:
        for c in children:
            c.select_set(True)
        bpy.context.view_layer.objects.active = children[0]
        if len(children) > 1:
            bpy.ops.object.join()
        merged = bpy.context.view_layer.objects.active
        bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        bpy.context.scene.cursor.location = parent_obj.location
        bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
        name = parent_obj.name
        bpy.data.objects.remove(parent_obj, do_unlink=True)
        merged.name = name
    else:
        parent_obj.select_set(True)
        for c in children:
            c.select_set(True)
        bpy.context.view_layer.objects.active = parent_obj
        bpy.ops.object.join()

join_children_into(obj_base)
join_children_into(obj_beam)
join_children_into(obj_crank)
join_children_into(obj_pit)
join_children_into(obj_rod)

for o in bpy.context.scene.objects:
    if o.type == 'MESH':
        print(f"  {o.name}: loc={tuple(round(v,4) for v in o.location)}, verts={len(o.data.vertices)}, faces={len(o.data.polygons)}")

bpy.ops.export_scene.gltf(
    filepath=glb_out,
    export_format='GLB',
    export_apply=False,
    export_texcoords=True,
    export_normals=True,
    export_materials='EXPORT',
    export_image_format='WEBP',
    export_image_quality=85,
)
print("Exported smooth beveled rig:", glb_out, "size:", os.path.getsize(glb_out))
