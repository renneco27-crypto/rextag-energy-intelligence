import bpy
import bmesh
import math
import os
from mathutils import Vector, Matrix

glb_out = r"c:\Users\yuze2\Documents\antigravity\keen-maxwell\assets\models\oil-well-rigged.glb"

# Clean existing objects/meshes safely (preserves live Blender MCP addon if run in UI!)
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o, do_unlink=True)
for m in list(bpy.data.meshes):
    bpy.data.meshes.remove(m, do_unlink=True)

# ---------------------------------------------------------------------------
# 1. REALISTIC CC0 PBR MATERIALS (Poly Haven metal_plate / blue_metal_plate / brushed_concrete)
# ---------------------------------------------------------------------------
PBR_DIR = r"c:\Users\yuze2\Documents\antigravity\keen-maxwell\assets\textures\pbr\prepared"

_img_cache = {}
def load_pbr_img(filename, colorspace="sRGB"):
    key = (filename, colorspace)
    if key in _img_cache:
        return _img_cache[key]
    path = os.path.join(PBR_DIR, filename)
    img = bpy.data.images.load(path, check_existing=True)
    img.colorspace_settings.name = colorspace
    img.pack()
    _img_cache[key] = img
    return img

def make_pbr_mat(name, albedo_file, arm_file, nor_file=None, normal_strength=0.85):
    mat = bpy.data.materials.get(name) or bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    nodes = nt.nodes
    links = nt.links
    bsdf = nodes.get("Principled BSDF")

    # Albedo / Base Color (sRGB)
    tex_alb = nodes.new("ShaderNodeTexImage")
    tex_alb.image = load_pbr_img(albedo_file, "sRGB")
    links.new(tex_alb.outputs["Color"], bsdf.inputs["Base Color"])

    # Packed ARM map (R=AO, G=Roughness, B=Metallic) — glTF 2.0 native layout
    tex_arm = nodes.new("ShaderNodeTexImage")
    tex_arm.image = load_pbr_img(arm_file, "Non-Color")
    sep = nodes.new("ShaderNodeSeparateColor")
    links.new(tex_arm.outputs["Color"], sep.inputs["Color"])
    links.new(sep.outputs["Green"], bsdf.inputs["Roughness"])
    links.new(sep.outputs["Blue"], bsdf.inputs["Metallic"])

    # Tangent-space OpenGL Normal Map
    if nor_file:
        tex_nor = nodes.new("ShaderNodeTexImage")
        tex_nor.image = load_pbr_img(nor_file, "Non-Color")
        nrm = nodes.new("ShaderNodeNormalMap")
        nrm.inputs["Strength"].default_value = normal_strength
        links.new(tex_nor.outputs["Color"], nrm.inputs["Color"])
        links.new(nrm.outputs["Normal"], bsdf.inputs["Normal"])

    return mat

# Real photographic CC0 industrial PBR materials
mat_gunmetal = make_pbr_mat("RigGunmetal", "gunmetal_albedo.jpg", "gunmetal_arm.jpg", "gunmetal_nor.jpg", normal_strength=0.85)
mat_titanium = make_pbr_mat("RigTitanium", "titanium_albedo.jpg", "titanium_arm.jpg", "gunmetal_nor.jpg", normal_strength=0.65)
mat_darkiron = make_pbr_mat("RigDarkIron", "darkiron_albedo.jpg", "darkiron_arm.jpg", "darkiron_nor.jpg", normal_strength=0.95)
mat_chrome   = make_pbr_mat("RigChrome",   "chrome_albedo.jpg",   "chrome_arm.jpg",   "gunmetal_nor.jpg", normal_strength=0.22)
mat_orange   = make_pbr_mat("RigOrange",   "orange_albedo.jpg",   "orange_arm.jpg",   "orange_nor.jpg",   normal_strength=0.70)
mat_concrete = make_pbr_mat("RigConcrete", "concrete_albedo.jpg", "concrete_arm.jpg", "concrete_nor.jpg", normal_strength=1.00)

# ---------------------------------------------------------------------------
# 2. GEOMETRY HELPERS (Crisp beveled CAD primitives + clean normals)
# ---------------------------------------------------------------------------
def apply_clean_shading(o, bevel_w=0.003, segs=2, smooth=False):
    if bevel_w > 0:
        mod = o.modifiers.new("Bevel", 'BEVEL')
        mod.width = bevel_w
        mod.segments = segs
        mod.limit_method = 'ANGLE'
        mod.angle_limit = math.radians(32)
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.modifier_apply(modifier=mod.name)
    for p in o.data.polygons:
        p.use_smooth = smooth

def add_box(name, parent, loc_local, size_xyz, mat, rot_euler=(0, 0, 0), bevel_w=0.003, smooth=False):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0))
    b = bpy.context.active_object
    b.name = name
    b.scale = size_xyz
    bpy.ops.object.transform_apply(scale=True)
    b.data.materials.append(mat)
    apply_clean_shading(b, bevel_w=bevel_w, segs=2, smooth=smooth)
    b.parent = parent
    b.location = Vector(loc_local)
    b.rotation_euler = rot_euler
    return b

def add_cylinder(name, parent, loc_local, radius, depth, rot_euler, mat, verts=28, bevel_w=0.002, smooth=True):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=(0, 0, 0))
    c = bpy.context.active_object
    c.name = name
    c.data.materials.append(mat)
    apply_clean_shading(c, bevel_w=bevel_w, segs=2, smooth=smooth)
    c.parent = parent
    c.location = Vector(loc_local)
    c.rotation_euler = rot_euler
    return c

def add_strut(name, parent, p0, p1, width_x, width_y, mat, bevel_w=0.0025):
    """Create a structural steel beam/strut cleanly spanning from p0 to p1 in parent-local space."""
    v0, v1 = Vector(p0), Vector(p1)
    diff = v1 - v0
    length = diff.length
    if length < 1e-5:
        return None
    mid = 0.5 * (v0 + v1)
    q = diff.normalized().to_track_quat('Z', 'Y')
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0))
    s = bpy.context.active_object
    s.name = name
    s.scale = (width_x, width_y, length)
    bpy.ops.object.transform_apply(scale=True)
    s.data.materials.append(mat)
    apply_clean_shading(s, bevel_w=bevel_w, segs=2, smooth=False)
    s.parent = parent
    s.location = mid
    s.rotation_euler = q.to_euler()
    return s

def add_pipe_strut(name, parent, p0, p1, radius, mat, verts=16):
    v0, v1 = Vector(p0), Vector(p1)
    diff = v1 - v0
    length = diff.length
    if length < 1e-5:
        return None
    mid = 0.5 * (v0 + v1)
    q = diff.normalized().to_track_quat('Z', 'Y')
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=length, location=(0, 0, 0))
    c = bpy.context.active_object
    c.name = name
    c.data.materials.append(mat)
    for p in c.data.polygons:
        p.use_smooth = True
    c.parent = parent
    c.location = mid
    c.rotation_euler = q.to_euler()
    return c

def add_ibeam_strut(name, parent, p0, p1, depth_x, flange_y, mat_web, mat_flange):
    """True architectural H-beam / I-beam strut spanning p0 -> p1."""
    v0, v1 = Vector(p0), Vector(p1)
    diff = v1 - v0
    length = diff.length
    mid = 0.5 * (v0 + v1)
    q = diff.normalized().to_track_quat('Z', 'Y')
    # Central web
    add_strut(name + "_Web", parent, p0, p1, depth_x * 0.85, flange_y * 0.30, mat_web, bevel_w=0.0015)
    # Front & back flanges offset along local X of the beam
    local_x = q @ Vector((1, 0, 0))
    off = local_x * (depth_x * 0.44)
    add_strut(name + "_FlA", parent, v0 + off, v1 + off, depth_x * 0.16, flange_y, mat_flange, bevel_w=0.0015)
    add_strut(name + "_FlB", parent, v0 - off, v1 - off, depth_x * 0.16, flange_y, mat_flange, bevel_w=0.0015)

# ---------------------------------------------------------------------------
# 3. EXACT RIG PIVOTS (100% synced to Three.js animation in HTML!)
# ---------------------------------------------------------------------------
PIV_BEAM  = Vector((-0.16, 0.0, 0.422))
PIV_CRANK = Vector((0.36,  0.0, -0.02))
PIV_PIT   = Vector((0.345, 0.0, 0.340))

def make_empty_mesh_obj(name, loc):
    me = bpy.data.meshes.new(name + "EmptyMesh")
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    o.location = Vector(loc)
    return o

obj_base  = make_empty_mesh_obj("Base",   (0, 0, 0))
obj_beam  = make_empty_mesh_obj("Beam",   PIV_BEAM)
obj_crank = make_empty_mesh_obj("Crank",  PIV_CRANK)
obj_pit   = make_empty_mesh_obj("Pitman", PIV_PIT)
obj_rod   = make_empty_mesh_obj("Rod",    (0, 0, 0))

# ---------------------------------------------------------------------------
# 4. ZERO-GLITCH QUAD-TOPOLOGY HORSEHEAD + ORANGE TIP + X-CROSS TRUSS BEAM
# ---------------------------------------------------------------------------
def build_horsehead_and_beam(parent):
    """
    100% quad-topology CNC horsehead (ZERO n-gons, ZERO inset glitches, ZERO z-fighting!)
    with recessed flat steel side pockets, raised curved outer flange rim, internal radial ribs,
    and a vivid Rextag Safety-Orange bottom nose tip cap!
    """
    R_out = 0.555
    R_rim_in = 0.528      # inner edge of curved outer steel rim
    x_back = -0.355       # back edge welded to truss beam
    z_top_back = 0.120
    z_bot_back = 0.004
    a_min = math.radians(-27.5)
    a_max = math.radians(+25.0)
    n_seg = 40

    # Helper to build a clean solid quad strip extrusion in Y=[-hy, +hy]
    def make_quad_plate(name, p_inner_list, p_outer_list, hy, mat, bevel_w=0.0025, smooth=False):
        bm = bmesh.new()
        m = len(p_inner_list)
        vi_f = [bm.verts.new(Vector((p.x, -hy, p.z))) for p in p_inner_list]
        vo_f = [bm.verts.new(Vector((p.x, -hy, p.z))) for p in p_outer_list]
        vi_b = [bm.verts.new(Vector((p.x, +hy, p.z))) for p in p_inner_list]
        vo_b = [bm.verts.new(Vector((p.x, +hy, p.z))) for p in p_outer_list]
        for i in range(m - 1):
            # Front & back flat quad strips
            bm.faces.new([vi_f[i], vo_f[i], vo_f[i+1], vi_f[i+1]])
            bm.faces.new([vi_b[i+1], vo_b[i+1], vo_b[i], vi_b[i]])
            # Outer & inner perimeter walls
            bm.faces.new([vo_f[i], vo_b[i], vo_b[i+1], vo_f[i+1]])
            bm.faces.new([vi_f[i+1], vi_b[i+1], vi_b[i], vi_f[i]])
        # End caps
        bm.faces.new([vi_f[0], vi_b[0], vo_b[0], vo_f[0]])
        bm.faces.new([vo_f[-1], vo_b[-1], vi_b[-1], vi_f[-1]])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        me = bpy.data.meshes.new(name + "_Mesh")
        bm.to_mesh(me)
        bm.free()
        o = bpy.data.objects.new(name, me)
        bpy.context.collection.objects.link(o)
        o.data.materials.append(mat)
        apply_clean_shading(o, bevel_w=bevel_w, segs=2, smooth=smooth)
        o.parent = parent
        o.location = Vector((0, 0, 0))
        return o

    # A. Recessed Inner Steel Web (pure quad fan from back spine to R_rim_in — 100% flat, zero n-gon glitch!)
    pts_spine = []
    pts_arc_in = []
    pts_arc_out = []
    for i in range(n_seg + 1):
        t = i / n_seg
        a = a_min + t * (a_max - a_min)
        z_sp = z_bot_back + t * (z_top_back - z_bot_back)
        pts_spine.append(Vector((x_back, 0.0, z_sp)))
        pts_arc_in.append(Vector((-R_rim_in * math.cos(a), 0.0, R_rim_in * math.sin(a))))
        pts_arc_out.append(Vector((-R_out * math.cos(a), 0.0, R_out * math.sin(a))))

    # Inner recessed pocket plate (hy = 0.026 -> recessed 22mm inward from outer rim!)
    make_quad_plate("HH_InnerWeb", pts_spine, pts_arc_in, hy=0.026, mat=mat_gunmetal, bevel_w=0.0015, smooth=False)

    # B. Raised Outer Curved Steel Rim Flange (hy = 0.048, crisp 27mm curved flange)
    # Main upper gunmetal rim: from orange cutoff (t >= 0.16) to top (t = 1.0)
    cut_idx = 7  # bottom ~17% of arc gets the Rextag Safety-Orange tip cap!
    make_quad_plate(
        "HH_CurvedRimMain",
        pts_arc_in[cut_idx:],
        pts_arc_out[cut_idx:],
        hy=0.048,
        mat=mat_titanium,
        bevel_w=0.003,
        smooth=False,
    )

    # C. REXTAG SAFETY-ORANGE BOTTOM TIP CAP (single seamless solid collar wrapping the bottom nose — ZERO gap!)
    pts_tip_in = []
    pts_tip_out = []
    for i in range(cut_idx + 1):
        t = i / n_seg
        a = a_min + t * (a_max - a_min)
        r_in_tip = (R_rim_in - 0.048) if i < 4 else (R_rim_in - 0.014)
        pts_tip_in.append(Vector((-r_in_tip * math.cos(a), 0.0, r_in_tip * math.sin(a))))
        pts_tip_out.append(Vector((-(R_out + 0.004) * math.cos(a), 0.0, (R_out + 0.004) * math.sin(a))))
    make_quad_plate(
        "HH_OrangeTip",
        pts_tip_in,
        pts_tip_out,
        hy=0.051,
        mat=mat_orange,
        bevel_w=0.003,
        smooth=False,
    )

    # D. Raised Top & Bottom Structural Flange Chords framing the recessed side pockets!
    p_top_arc = pts_arc_out[-1]
    p_top_sp  = Vector((x_back, 0.0, z_top_back))
    add_strut("HH_TopFlange", parent, p_top_sp, p_top_arc, 0.026, 0.096, mat_titanium, bevel_w=0.003)

    p_bot_sp  = Vector((x_back, 0.0, z_bot_back))
    p_bot_arc = pts_arc_in[0]
    add_strut("HH_BotFlange", parent, p_bot_sp, p_bot_arc, 0.026, 0.096, mat_titanium, bevel_w=0.003)

    # E. Internal Radial Reinforcing Ribs & Chrome Bolts inside BOTH recessed pockets
    for side, y_in in [("L", -0.031), ("R", +0.031)]:
        for ang_deg, tag in [(-10, "Bot"), (10, "Top")]:
            ang = math.radians(ang_deg)
            p_start = Vector((x_back - 0.01, y_in, 0.062 + math.sin(ang) * 0.035))
            p_end   = Vector((-0.515 * math.cos(ang), y_in, 0.515 * math.sin(ang)))
            add_strut(f"HH_Rib_{side}_{tag}", parent, p_start, p_end, 0.012, 0.012, mat_darkiron, bevel_w=0.0018)
        for bx, bz in [(-0.465, 0.125), (-0.465, -0.025)]:
            add_cylinder(
                f"HH_PocketBolt_{side}_{int((bz+1)*100)}",
                parent,
                (bx, y_in + (0.005 if y_in > 0 else -0.005), bz),
                radius=0.006,
                depth=0.010,
                rot_euler=(math.pi / 2, 0, 0),
                mat=mat_chrome,
                bevel_w=0.0015,
            )

    # F. Forged Steel Weld Collar + Gusset Caps welding Horsehead onto the X-Cross Steel Truss
    add_box("HH_WeldBlock",  parent, (-0.360, 0.0, 0.062), (0.064, 0.104, 0.128), mat_darkiron, bevel_w=0.0035)
    add_box("HH_WeldCapTop", parent, (-0.352, 0.0, 0.122), (0.084, 0.108, 0.018), mat_titanium, bevel_w=0.003)
    add_box("HH_WeldCapBot", parent, (-0.352, 0.0, 0.004), (0.084, 0.108, 0.018), mat_titanium, bevel_w=0.003)
    for side, yoff in [("L", -0.054), ("R", +0.054)]:
        for bz in [0.028, 0.096]:
            add_cylinder(
                f"WeldBolt_{side}_{int(bz*100)}",
                parent,
                (-0.360, yoff, bz),
                radius=0.007,
                depth=0.014,
                rot_euler=(math.pi / 2, 0, 0),
                mat=mat_chrome,
                bevel_w=0.0015,
            )

    # G. HOLLOW X-CROSS STEEL BRIDGE-TRUSS WALKING BEAM
    beam_len = 0.905
    beam_cx  = 0.075
    z_top    = 0.114
    z_bot    = 0.010
    z_mid    = 0.5 * (z_top + z_bot)
    bay_h    = z_top - z_bot

    for side, yoff in [("L", -0.040), ("R", +0.040)]:
        add_box(f"ChordTop_{side}", parent, (beam_cx, yoff, z_top), (beam_len, 0.018, 0.016), mat_gunmetal, bevel_w=0.002)
        add_box(f"ChordBot_{side}", parent, (beam_cx, yoff, z_bot), (beam_len, 0.018, 0.016), mat_gunmetal, bevel_w=0.002)

    bays = [-0.365, -0.220, -0.075, 0.075, 0.225, 0.375, 0.515]
    for bi, bx in enumerate(bays):
        add_box(f"TieTop_{bi}", parent, (bx, 0.0, z_top), (0.016, 0.094, 0.015), mat_titanium, bevel_w=0.002)
        add_box(f"TieBot_{bi}", parent, (bx, 0.0, z_bot), (0.016, 0.094, 0.015), mat_titanium, bevel_w=0.002)
        for side, yoff in [("L", -0.040), ("R", +0.040)]:
            add_box(f"Post_{bi}_{side}", parent, (bx, yoff, z_mid), (0.014, 0.015, bay_h), mat_gunmetal, bevel_w=0.002)

    for bi in range(len(bays) - 1):
        x0, x1 = bays[bi], bays[bi + 1]
        for side, yoff in [("L", -0.040), ("R", +0.040)]:
            add_strut(f"XBrace_{bi}_{side}_A", parent, (x0, yoff, z_bot), (x1, yoff, z_top), 0.011, 0.011, mat_titanium, bevel_w=0.0015)
            add_strut(f"XBrace_{bi}_{side}_B", parent, (x0, yoff, z_top), (x1, yoff, z_bot), 0.011, 0.011, mat_gunmetal, bevel_w=0.0015)

    # Saddle Bearing Collar + Tail Equalizer Hanger Bracket
    add_cylinder("SaddleCollar", parent, (0, 0, 0), radius=0.033, depth=0.118, rot_euler=(math.pi / 2, 0, 0), mat=mat_darkiron, bevel_w=0.0035)
    for side, yoff in [("L", -0.040), ("R", +0.040)]:
        add_box(f"TailBracket_{side}", parent, (0.505, yoff, -0.036), (0.032, 0.018, 0.095), mat_gunmetal, bevel_w=0.0025)
    eq_local = PIV_PIT - PIV_BEAM
    add_cylinder("EqualizerPin", parent, eq_local, radius=0.020, depth=0.205, rot_euler=(math.pi / 2, 0, 0), mat=mat_titanium, bevel_w=0.0035)

build_horsehead_and_beam(obj_beam)

# ---------------------------------------------------------------------------
# 5. ARCHITECTURAL INDUSTRIAL STEEL BASE (100% replacing Meshy plastic body!)
# ---------------------------------------------------------------------------
def build_industrial_base(parent):
    z_gnd = -0.460
    z_plinth_top = -0.415
    z_skid_top = -0.355

    # A. Concrete Foundation Plinth (matches reference base slab)
    add_box("BasePlinth", parent, (0.14, 0.0, 0.5 * (z_gnd + z_plinth_top)), (1.22, 0.44, z_plinth_top - z_gnd), mat_concrete, bevel_w=0.004)

    # B. Heavy Structural Steel Skid Frame (longitudinal I-beams + cross beams + deck)
    skid_z = 0.5 * (z_plinth_top + z_skid_top)
    skid_h = z_skid_top - z_plinth_top
    for side, yoff in [("L", -0.155), ("R", +0.155)]:
        add_box(f"SkidRailWeb_{side}", parent, (0.14, yoff, skid_z), (1.14, 0.018, skid_h), mat_darkiron, bevel_w=0.002)
        add_box(f"SkidRailTop_{side}", parent, (0.14, yoff, z_skid_top - 0.006), (1.15, 0.052, 0.012), mat_titanium, bevel_w=0.002)
        add_box(f"SkidRailBot_{side}", parent, (0.14, yoff, z_plinth_top + 0.006), (1.15, 0.052, 0.012), mat_titanium, bevel_w=0.002)
    # Cross-beams & deck plate
    for xi, bx in enumerate([-0.41, -0.22, -0.02, 0.18, 0.36, 0.54, 0.69]):
        add_box(f"SkidCross_{xi}", parent, (bx, 0.0, skid_z), (0.032, 0.35, skid_h * 0.85), mat_gunmetal, bevel_w=0.002)
    add_box("SkidDeckPlate", parent, (0.14, 0.0, z_skid_top - 0.003), (1.10, 0.31, 0.008), mat_darkiron, bevel_w=0.0015)

    # C. Safety Perimeter Handrails around the Skid (exact industrial detail from reference!)
    rail_h1 = z_skid_top + 0.090
    rail_h2 = z_skid_top + 0.175
    rail_r  = 0.0055
    for side, yoff in [("L", -0.185), ("R", +0.185)]:
        # Stanchion posts along both long sides
        post_xs = [-0.41, -0.22, -0.04, 0.14, 0.54, 0.70]
        for pi, px in enumerate(post_xs):
            add_pipe_strut(f"RailPost_{side}_{pi}", parent, (px, yoff, z_skid_top), (px, yoff, rail_h2), rail_r, mat_gunmetal, verts=12)
        # Front & rear horizontal rail segments (leaving clearance around rotating crank at x=0.18..0.52)
        for rh_tag, rh in [("Mid", rail_h1), ("Top", rail_h2)]:
            add_pipe_strut(f"RailSideF_{side}_{rh_tag}", parent, (-0.41, yoff, rh), (0.14, yoff, rh), rail_r, mat_titanium, verts=12)
            add_pipe_strut(f"RailSideR_{side}_{rh_tag}", parent, (0.54, yoff, rh), (0.70, yoff, rh), rail_r, mat_titanium, verts=12)
    # End rails at front (x=-0.41) & rear (x=0.70)
    for end_tag, ex in [("Front", -0.41), ("Rear", 0.70)]:
        for rh_tag, rh in [("Mid", rail_h1), ("Top", rail_h2)]:
            add_pipe_strut(f"RailEnd_{end_tag}_{rh_tag}", parent, (ex, -0.185, rh), (ex, +0.185, rh), rail_r, mat_titanium, verts=12)

    # D. TWIN ANGLED A-FRAME SAMSON POST H-BEAM LEGS + SADDLE PILLOW BLOCK
    apex_z = PIV_BEAM.z - 0.020
    apex_x = PIV_BEAM.x
    for side, y_bot, y_top in [("L", -0.125, -0.056), ("R", +0.125, +0.056)]:
        # Front angled H-beam leg (from x=-0.36 to apex x=-0.16)
        add_ibeam_strut(f"AFrameFront_{side}", parent, (-0.36, y_bot, z_skid_top), (apex_x - 0.012, y_top, apex_z), 0.044, 0.036, mat_darkiron, mat_gunmetal)
        # Rear angled H-beam leg (from x=+0.05 to apex x=-0.16)
        add_ibeam_strut(f"AFrameRear_{side}",  parent, (0.05,  y_bot, z_skid_top), (apex_x + 0.012, y_top, apex_z), 0.044, 0.036, mat_darkiron, mat_gunmetal)
        # Mid horizontal tie between front & rear legs
        add_strut(f"AFrameMidTie_{side}", parent, (-0.26, y_bot * 0.72, 0.03), (-0.055, y_bot * 0.72, 0.03), 0.022, 0.022, mat_titanium, bevel_w=0.002)

    # Cross-bracing between Left & Right Samson Post legs
    for zi, (zt, xf, xr, yw) in enumerate([
        (-0.18, -0.315, 0.002, 0.110),
        ( 0.05, -0.255, -0.058, 0.090),
        ( 0.26, -0.200, -0.112, 0.070),
    ]):
        add_strut(f"SamsonTieF_{zi}", parent, (xf, -yw, zt), (xf, +yw, zt), 0.018, 0.018, mat_titanium, bevel_w=0.002)
        add_strut(f"SamsonTieR_{zi}", parent, (xr, -yw, zt), (xr, +yw, zt), 0.018, 0.018, mat_titanium, bevel_w=0.002)
    # Diagonal X-bracing on the rear face of the A-frame
    add_strut("SamsonX_1", parent, (0.002, -0.105, -0.18), (-0.058, +0.088, 0.05), 0.014, 0.014, mat_gunmetal, bevel_w=0.0015)
    add_strut("SamsonX_2", parent, (0.002, +0.105, -0.18), (-0.058, -0.088, 0.05), 0.014, 0.014, mat_gunmetal, bevel_w=0.0015)

    # Heavy Saddle Bearing Head & Pillow Block at apex (PIV_BEAM)
    add_box("SaddleHeadPlate", parent, (apex_x, 0.0, apex_z - 0.005), (0.096, 0.150, 0.028), mat_gunmetal, bevel_w=0.003)
    for side, yoff in [("L", -0.068), ("R", +0.068)]:
        add_box(f"PillowBlock_{side}", parent, (apex_x, yoff, PIV_BEAM.z - 0.004), (0.064, 0.028, 0.052), mat_titanium, bevel_w=0.003)
    add_cylinder("SaddlePin", parent, PIV_BEAM, radius=0.022, depth=0.155, rot_euler=(math.pi / 2, 0, 0), mat=mat_chrome, bevel_w=0.003)

    # E. INTEGRATED FRONT ACCESS LADDER + TOP SAFETY CAGE (Signature detail from reference!)
    lad_bot_x, lad_top_x = -0.395, -0.228
    lad_bot_z, lad_top_z = z_skid_top, 0.305
    for side, yoff in [("L", -0.048), ("R", +0.048)]:
        add_pipe_strut(f"LadderRail_{side}", parent, (lad_bot_x, yoff, lad_bot_z), (lad_top_x, yoff, lad_top_z), 0.007, mat_titanium, verts=12)
    n_rungs = 9
    for ri in range(n_rungs):
        t = (ri + 0.5) / n_rungs
        rx = lad_bot_x + t * (lad_top_x - lad_bot_x)
        rz = lad_bot_z + t * (lad_top_z - lad_bot_z)
        add_pipe_strut(f"LadderRung_{ri}", parent, (rx, -0.048, rz), (rx, +0.048, rz), 0.005, mat_gunmetal, verts=10)
    # Top safety platform & handrail cage at z = 0.25..0.37
    plat_z = 0.255
    add_box("LadderPlatform", parent, (-0.255, 0.0, plat_z), (0.095, 0.145, 0.012), mat_darkiron, bevel_w=0.002)
    cage_z1, cage_z2 = plat_z + 0.060, plat_z + 0.115
    for cx, cy in [(-0.300, -0.070), (-0.300, +0.070), (-0.210, -0.070), (-0.210, +0.070)]:
        add_pipe_strut(f"CagePost_{int(cx*100)}_{int(cy*100)}", parent, (cx, cy, plat_z), (cx, cy, cage_z2), 0.0045, mat_titanium, verts=10)
    for cz_tag, cz in [("Mid", cage_z1), ("Top", cage_z2)]:
        add_pipe_strut(f"CageFront_{cz_tag}", parent, (-0.300, -0.070, cz), (-0.300, +0.070, cz), 0.0045, mat_titanium, verts=10)
        add_pipe_strut(f"CageSideL_{cz_tag}", parent, (-0.300, -0.070, cz), (-0.210, -0.070, cz), 0.0045, mat_titanium, verts=10)
        add_pipe_strut(f"CageSideR_{cz_tag}", parent, (-0.300, +0.070, cz), (-0.210, +0.070, cz), 0.0045, mat_titanium, verts=10)

    # F. GEARBOX REDUCER HOUSING + SPOKED FLYWHEEL + ELECTRIC DRIVE MOTOR + V-BELTS
    gx, gz = PIV_CRANK.x, PIV_CRANK.z
    # Heavy cast-steel gearbox pedestal (narrower than y=±0.054 so cranks at y=±0.072 rotate cleanly!)
    add_box("GearboxPedestal", parent, (gx, 0.0, -0.225), (0.24, 0.096, 0.26), mat_darkiron, bevel_w=0.004)
    add_box("GearboxMidCollar", parent, (gx, 0.0, -0.105), (0.26, 0.104, 0.024), mat_titanium, bevel_w=0.003)
    # Cylindrical upper reducer drum around gearbox shaft
    add_cylinder("GearboxDrum", parent, (gx, 0.0, gz), radius=0.092, depth=0.094, rot_euler=(math.pi / 2, 0, 0), mat=mat_gunmetal, bevel_w=0.004)
    add_cylinder("GearboxFrontDrum", parent, (gx - 0.075, 0.0, gz - 0.015), radius=0.068, depth=0.088, rot_euler=(math.pi / 2, 0, 0), mat=mat_gunmetal, bevel_w=0.004)
    add_cylinder("GearboxShaft", parent, PIV_CRANK, radius=0.026, depth=0.225, rot_euler=(math.pi / 2, 0, 0), mat=mat_chrome, bevel_w=0.003)

    # Side Electrical Control Cabinet bolted onto the skid beside the gearbox (matches reference!)
    add_box("ControlCabinet", parent, (0.21, -0.125, -0.265), (0.095, 0.075, 0.145), mat_gunmetal, bevel_w=0.003)
    add_box("ControlDoor",    parent, (0.21, -0.163, -0.265), (0.078, 0.008, 0.125), mat_titanium, bevel_w=0.002)

    # Spoked Steel Flywheel / Sheave Pulley on the rear of the gearbox!
    fw_x, fw_y, fw_z = 0.455, -0.095, 0.025
    fw_r = 0.082
    # Outer rim built from 24-seg hollow ring (torus)
    bpy.ops.mesh.primitive_torus_add(
        major_radius=fw_r,
        minor_radius=0.011,
        major_segments=32,
        minor_segments=12,
        location=(0, 0, 0),
        rotation=(math.pi / 2, 0, 0),
    )
    fw_rim = bpy.context.active_object
    fw_rim.name = "FlywheelRim"
    fw_rim.data.materials.append(mat_titanium)
    for p in fw_rim.data.polygons:
        p.use_smooth = True
    fw_rim.parent = parent
    fw_rim.location = Vector((fw_x, fw_y, fw_z))
    add_cylinder("FlywheelHub", parent, (fw_x, fw_y, fw_z), radius=0.022, depth=0.032, rot_euler=(math.pi / 2, 0, 0), mat=mat_darkiron, bevel_w=0.002)
    add_cylinder("FlywheelAxle", parent, (fw_x, -0.048, fw_z), radius=0.014, depth=0.11, rot_euler=(math.pi / 2, 0, 0), mat=mat_chrome, bevel_w=0.002)
    for si in range(6):
        ang = (si / 6.0) * math.tau
        p_sp = (fw_x + math.cos(ang) * fw_r, fw_y, fw_z + math.sin(ang) * fw_r)
        add_pipe_strut(f"FlywheelSpoke_{si}", parent, (fw_x, fw_y, fw_z), p_sp, 0.0065, mat_gunmetal, verts=10)

    # Rear Electric Drive Motor + Cooling Fins + Pulley + Twin V-Belts!
    mx, my, mz = 0.625, 0.0, -0.255
    add_box("MotorMount", parent, (mx, my, -0.328), (0.145, 0.135, 0.050), mat_darkiron, bevel_w=0.003)
    add_cylinder("MotorBody", parent, (mx, my, mz), radius=0.062, depth=0.135, rot_euler=(0, math.pi / 2, 0), mat=mat_gunmetal, bevel_w=0.004)
    # Cooling fins around motor
    for fi in range(6):
        fx = mx - 0.045 + fi * 0.018
        add_cylinder(f"MotorFin_{fi}", parent, (fx, my, mz), radius=0.068, depth=0.005, rot_euler=(0, math.pi / 2, 0), mat=mat_titanium, bevel_w=0.001)
    add_cylinder("MotorPulley", parent, (mx, fw_y, mz), radius=0.026, depth=0.022, rot_euler=(math.pi / 2, 0, 0), mat=mat_chrome, bevel_w=0.002)
    # Twin V-belts connecting motor pulley up to gearbox flywheel!
    add_strut("VBelt_Top", parent, (fw_x + 0.055, fw_y, fw_z + 0.058), (mx + 0.022, fw_y, mz + 0.012), 0.008, 0.014, mat_darkiron, bevel_w=0.001)
    add_strut("VBelt_Bot", parent, (fw_x - 0.048, fw_y, fw_z - 0.064), (mx - 0.020, fw_y, mz - 0.018), 0.008, 0.014, mat_darkiron, bevel_w=0.001)

    # G. WELLHEAD CHRISTMAS TREE + VALVE HANDWHEELS + HORIZONTAL FLOWLINE PIPE + ORANGE MARKER POST
    wx = -0.692
    # Bolted square wellhead base flange
    add_box("WellheadBase", parent, (wx, 0.0, z_gnd + 0.016), (0.135, 0.135, 0.032), mat_darkiron, bevel_w=0.003)
    # Stacked flanged spools rising to stuffing box
    add_cylinder("WellheadTrunk", parent, (wx, 0.0, -0.28), radius=0.032, depth=0.33, rot_euler=(0, 0, 0), mat=mat_gunmetal, bevel_w=0.002)
    for fi, fz in enumerate([-0.39, -0.31, -0.23, -0.15, -0.11]):
        add_cylinder(f"WellheadFlange_{fi}", parent, (wx, 0.0, fz), radius=0.050, depth=0.018, rot_euler=(0, 0, 0), mat=mat_titanium, bevel_w=0.002)
    # 3 Side Valve Stems + Spoked Handwheels (matching reference!)
    for vi, (vx_off, vz) in enumerate([(-0.075, -0.35), (+0.075, -0.27), (-0.075, -0.19)]):
        add_cylinder(f"ValveBody_{vi}", parent, (wx + vx_off * 0.55, 0.0, vz), radius=0.020, depth=0.070, rot_euler=(0, math.pi / 2, 0), mat=mat_gunmetal, bevel_w=0.002)
        bpy.ops.mesh.primitive_torus_add(
            major_radius=0.032,
            minor_radius=0.005,
            major_segments=20,
            minor_segments=10,
            location=(0, 0, 0),
            rotation=(0, math.pi / 2, 0),
        )
        hw = bpy.context.active_object
        hw.name = f"Handwheel_{vi}"
        hw.data.materials.append(mat_titanium)
        for p in hw.data.polygons:
            p.use_smooth = True
        hw.parent = parent
        hw.location = Vector((wx + vx_off, 0.0, vz))
        add_pipe_strut(f"HWSpokeA_{vi}", parent, (wx + vx_off, -0.030, vz), (wx + vx_off, +0.030, vz), 0.004, mat_darkiron, verts=8)
        add_pipe_strut(f"HWSpokeB_{vi}", parent, (wx + vx_off, 0.0, vz - 0.030), (wx + vx_off, 0.0, vz + 0.030), 0.004, mat_darkiron, verts=8)

    # Horizontal Flanged Steel Flowline Pipe running from wellhead along the front-right of the plinth!
    pipe_y = -0.265
    pipe_z = z_gnd + 0.065
    # Elbow out from wellhead
    add_pipe_strut("FlowlineOut", parent, (wx, 0.0, pipe_z), (wx, pipe_y, pipe_z), 0.026, mat_titanium, verts=18)
    # Main horizontal flowline
    add_pipe_strut("FlowlineMain", parent, (wx, pipe_y, pipe_z), (0.66, pipe_y, pipe_z), 0.026, mat_titanium, verts=18)
    # Pipe flanges & ground support pedestals
    for pi, px in enumerate([-0.54, -0.12, 0.30, 0.64]):
        add_cylinder(f"PipeFlange_{pi}", parent, (px, pipe_y, pipe_z), radius=0.040, depth=0.022, rot_euler=(0, math.pi / 2, 0), mat=mat_gunmetal, bevel_w=0.002)
        add_box(f"PipeSupport_{pi}", parent, (px, pipe_y, z_gnd + 0.028), (0.048, 0.068, 0.056), mat_darkiron, bevel_w=0.002)

    # Vertical Safety Marker Post with REXTAG ORANGE TIP beside the wellhead (exact reference touch!)
    mp_x, mp_y = wx - 0.16, -0.14
    add_cylinder("MarkerPostBase", parent, (mp_x, mp_y, z_gnd + 0.115), radius=0.016, depth=0.23, rot_euler=(0, 0, 0), mat=mat_gunmetal, bevel_w=0.002)
    add_cylinder("MarkerPostOrangeTip", parent, (mp_x, mp_y, z_gnd + 0.250), radius=0.017, depth=0.045, rot_euler=(0, 0, 0), mat=mat_orange, bevel_w=0.0025)

build_industrial_base(obj_base)

# ---------------------------------------------------------------------------
# 6. CURVED BEVELED COUNTERWEIGHT CRANKS + ORANGE PIVOT ACCENT PLATES
# ---------------------------------------------------------------------------
def make_curved_counterweight(name, parent, y_offset, mat_arm, mat_weight, mat_accent):
    bm = bmesh.new()
    pts = []
    n_arc = 24
    for i in range(n_arc):
        a = math.pi * 0.5 + (i / (n_arc - 1)) * math.pi
        pts.append(Vector((-0.075 + math.cos(a) * 0.115, 0.0, math.sin(a) * 0.105)))
    for i in range(n_arc):
        a = -math.pi * 0.5 + (i / (n_arc - 1)) * math.pi
        pts.append(Vector((0.085 + math.cos(a) * 0.052, 0.0, math.sin(a) * 0.052)))
    vs_f = [bm.verts.new(Vector((p.x, -0.016, p.z))) for p in pts]
    vs_b = [bm.verts.new(Vector((p.x, +0.016, p.z))) for p in pts]
    bm.faces.new(vs_f)
    bm.faces.new(list(reversed(vs_b)))
    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([vs_f[i], vs_f[j], vs_b[j], vs_b[i]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(me)
    bm.free()
    arm = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(arm)
    arm.data.materials.append(mat_arm)
    apply_clean_shading(arm, bevel_w=0.005, segs=2, smooth=False)
    arm.parent = parent
    arm.location = Vector((0, y_offset, 0))

    # Curved outer counterweight crescent
    bm2 = bmesh.new()
    pts2 = []
    for i in range(20):
        a = math.radians(105) + (i / 19.0) * math.radians(150)
        pts2.append(Vector((-0.070 + math.cos(a) * 0.132, 0.0, math.sin(a) * 0.122)))
    for i in range(20):
        a = math.radians(255) - (i / 19.0) * math.radians(150)
        pts2.append(Vector((-0.070 + math.cos(a) * 0.075, 0.0, math.sin(a) * 0.068)))
    vf2 = [bm2.verts.new(Vector((p.x, -0.021, p.z))) for p in pts2]
    vb2 = [bm2.verts.new(Vector((p.x, +0.021, p.z))) for p in pts2]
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
    apply_clean_shading(cw, bevel_w=0.005, segs=2, smooth=False)
    cw.parent = parent
    cw.location = Vector((0, y_offset, 0))

    # Rextag Safety-Orange Crank Hub Guard Plate (exact reference accent!)
    y_outer = y_offset + (0.022 if y_offset > 0 else -0.022)
    add_box(name + "_OrangeAccent", parent, (0.045, y_outer, -0.015), (0.058, 0.012, 0.048), mat_accent, rot_euler=(0, math.radians(22), 0), bevel_w=0.0035)

make_curved_counterweight("CrankArm_L", obj_crank, -0.072, mat_darkiron, mat_titanium, mat_orange)
make_curved_counterweight("CrankArm_R", obj_crank, +0.072, mat_darkiron, mat_titanium, mat_orange)
add_cylinder("CrankHub", obj_crank, (0, 0, 0), radius=0.034, depth=0.19, rot_euler=(math.pi / 2, 0, 0), mat=mat_gunmetal, bevel_w=0.003)
add_cylinder("CrankWristPin", obj_crank, (0.085, 0, 0), radius=0.016, depth=0.215, rot_euler=(math.pi / 2, 0, 0), mat=mat_chrome, bevel_w=0.0025)

# ---------------------------------------------------------------------------
# 7. MACHINED TWIN PITMAN ARMS & BRIDLE + CHROME POLISHED ROD
# ---------------------------------------------------------------------------
for side, yoff in [("L", -0.094), ("R", +0.094)]:
    add_cylinder(f"PitmanRod_{side}", obj_pit, (0, yoff, -0.19), radius=0.013, depth=0.39, rot_euler=(0, 0, 0), mat=mat_gunmetal, bevel_w=0.002)
    add_cylinder(f"PitmanTop_{side}", obj_pit, (0, yoff, 0.0),   radius=0.024, depth=0.024, rot_euler=(math.pi / 2, 0, 0), mat=mat_titanium, bevel_w=0.003)
    add_cylinder(f"PitmanBot_{side}", obj_pit, (0, yoff, -0.37), radius=0.022, depth=0.024, rot_euler=(math.pi / 2, 0, 0), mat=mat_titanium, bevel_w=0.003)

for side, yoff in [("L", -0.024), ("R", +0.024)]:
    add_cylinder(f"BridleCable_{side}", obj_rod, (-0.692, yoff, 0.230), radius=0.0055, depth=0.355, rot_euler=(0, 0, 0), mat=mat_titanium, bevel_w=0.001)
add_box("CarrierBar", obj_rod, (-0.692, 0.0, 0.055), (0.042, 0.088, 0.024), mat_darkiron, bevel_w=0.0035)
add_cylinder("PolishedRod", obj_rod, (-0.692, 0.0, -0.20), radius=0.011, depth=0.54, rot_euler=(0, 0, 0), mat=mat_chrome, bevel_w=0.002)

# ---------------------------------------------------------------------------
# 8. JOIN EACH RIG GROUP INTO ITS 5 CLEAN ANIMATION NODES & EXPORT GLB
# ---------------------------------------------------------------------------
def join_children_into(parent_obj):
    children = [c for c in bpy.context.scene.objects if c.parent == parent_obj and c.type == 'MESH']
    if not children:
        return parent_obj
    bpy.ops.object.select_all(action='DESELECT')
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
    return merged

def apply_box_uvs(obj, scale=2.4):
    """Deterministic world-scale triplanar box UV projection (zero stretching on beams, pipes & horsehead)."""
    me = obj.data
    bm = bmesh.new()
    bm.from_mesh(me)
    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        n = face.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in face.loops:
            co = loop.vert.co
            if ax >= ay and ax >= az:
                u, v = co.y * scale, co.z * scale
            elif ay >= ax and ay >= az:
                u, v = co.x * scale, co.z * scale
            else:
                u, v = co.x * scale, co.y * scale
            loop[uv_layer].uv = (u, v)
    bm.to_mesh(me)
    bm.free()
    me.update()

m_base  = join_children_into(obj_base)
m_beam  = join_children_into(obj_beam)
m_crank = join_children_into(obj_crank)
m_pit   = join_children_into(obj_pit)
m_rod   = join_children_into(obj_rod)

for o in [m_base, m_beam, m_crank, m_pit, m_rod]:
    apply_box_uvs(o, scale=2.4)
    print(f"  {o.name}: loc={tuple(round(v,4) for v in o.location)}, verts={len(o.data.vertices)}, faces={len(o.data.polygons)}")

bpy.ops.export_scene.gltf(
    filepath=glb_out,
    export_format='GLB',
    export_apply=False,
    export_texcoords=True,
    export_normals=True,
    export_materials='EXPORT',
    export_image_format='JPEG',
    export_jpeg_quality=85,
)
print("Exported industrial steel rig:", glb_out, "size:", os.path.getsize(glb_out))
