"""
Build the Rextag 3D Earth Globe in Blender (matching extracted_src/main.js).
- Radius: 2.0 (96x96 UV sphere, smooth shaded)
- Base Map: assets/textures/earth-dark.jpg (non-lit cities / dark Earth)
- Emissive Map: assets/textures/earth-night.jpg (lit cities, tinted #FFC27A)
- Atmospheric Fresnel Rim Shell: Radius 2.045, additive blue Fresnel (#38BEFA)
- World Shader: Ready to plug in Nano Banana equirectangular starfield image.

Run via Blender MCP `execute_blender_code` once Blender is connected,
or directly inside Blender's Scripting workspace.
"""
import os
import bpy

WORKSPACE = r"c:\Users\yuze2\Documents\antigravity\keen-maxwell"
DARK_TEX = os.path.join(WORKSPACE, "assets", "textures", "earth-dark.jpg")
NIGHT_TEX = os.path.join(WORKSPACE, "assets", "textures", "earth-night.jpg")
# Drop Nano Banana outputs here (optional overrides):
NB_STARS_TEX = os.path.join(WORKSPACE, "assets", "textures", "nanobanana-stars.png")
NB_LIT_TEX = os.path.join(WORKSPACE, "assets", "textures", "nanobanana-earth-lit.png")
NB_UNLIT_TEX = os.path.join(WORKSPACE, "assets", "textures", "nanobanana-earth-unlit.png")


def build_rextag_globe():
    # Clear existing Rextag objects if re-running
    for name in ("Rextag_Globe_Group", "Rextag_Earth", "Rextag_Atmosphere_Rim", "Rextag_Sun", "Rextag_Camera"):
        obj = bpy.data.objects.get(name)
        if obj:
            bpy.data.objects.remove(obj, do_unlink=True)

    # 1. Parent Empty (earthGroup)
    group = bpy.data.objects.new("Rextag_Globe_Group", None)
    bpy.context.collection.objects.link(group)

    # 2. Earth Sphere (SphereGeometry(2, 96, 96))
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=96, radius=2.0, location=(0, 0, 0))
    earth = bpy.context.active_object
    earth.name = "Rextag_Earth"
    earth.parent = group
    bpy.ops.object.shade_smooth()

    # Earth Material (earthMat: base earth-dark + emissive earth-night tinted #FFC27A)
    mat = bpy.data.materials.new(name="Rextag_Earth_Mat")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (600, 0)

    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (260, 0)
    bsdf.inputs["Roughness"].default_value = 0.72
    bsdf.inputs["Metallic"].default_value = 0.08
    bsdf.inputs["Emission Strength"].default_value = 1.65

    tex_coord = nt.nodes.new("ShaderNodeTexCoord")
    tex_coord.location = (-600, 0)

    # Non-lit / Dark Earth Texture
    dark_path = NB_UNLIT_TEX if os.path.exists(NB_UNLIT_TEX) else DARK_TEX
    tex_dark = nt.nodes.new("ShaderNodeTexImage")
    tex_dark.name = "Earth_Unlit_Map"
    tex_dark.label = "Earth Unlit (Non-Lit Cities)"
    tex_dark.location = (-320, 180)
    if os.path.exists(dark_path):
        tex_dark.image = bpy.data.images.load(dark_path, check_existing=True)

    # Lit Cities / Night Lights Texture
    night_path = NB_LIT_TEX if os.path.exists(NB_LIT_TEX) else NIGHT_TEX
    tex_night = nt.nodes.new("ShaderNodeTexImage")
    tex_night.name = "Earth_Lit_Cities_Map"
    tex_night.label = "Earth Lit Cities (Emissive)"
    tex_night.location = (-320, -160)
    if os.path.exists(night_path):
        tex_night.image = bpy.data.images.load(night_path, check_existing=True)

    # Warm ivory-gold city light tint (#FFE8C2 = 1.0, 0.910, 0.761)
    mix_tint = nt.nodes.new("ShaderNodeMix")
    mix_tint.data_type = "RGBA"
    mix_tint.blend_type = "MULTIPLY"
    mix_tint.inputs["Factor"].default_value = 1.0
    mix_tint.inputs[7].default_value = (1.0, 0.910, 0.761, 1.0)
    mix_tint.location = (0, -160)

    nt.links.new(tex_coord.outputs["UV"], tex_dark.inputs["Vector"])
    nt.links.new(tex_coord.outputs["UV"], tex_night.inputs["Vector"])
    nt.links.new(tex_dark.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(tex_night.outputs["Color"], mix_tint.inputs[6])
    nt.links.new(mix_tint.outputs[2], bsdf.inputs["Emission Color"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    earth.data.materials.append(mat)

    # 3. Atmospheric Rim Shell (SphereGeometry(2.045, 96, 96), Fresnel glow #38BEFA)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=96, radius=2.045, location=(0, 0, 0))
    rim = bpy.context.active_object
    rim.name = "Rextag_Atmosphere_Rim"
    rim.parent = group
    bpy.ops.object.shade_smooth()

    rim_mat = bpy.data.materials.new(name="Rextag_Atmosphere_Rim_Mat")
    rim_mat.use_nodes = True
    rnt = rim_mat.node_tree
    rnt.nodes.clear()

    r_out = rnt.nodes.new("ShaderNodeOutputMaterial")
    r_out.location = (600, 0)
    r_mix = rnt.nodes.new("ShaderNodeMixShader")
    r_mix.location = (380, 0)
    r_trans = rnt.nodes.new("ShaderNodeBsdfTransparent")
    r_trans.location = (120, 120)
    r_emit = rnt.nodes.new("ShaderNodeEmission")
    r_emit.location = (120, -60)
    r_emit.inputs["Color"].default_value = (0.22, 0.745, 0.98, 1.0)  # #38BEFA
    r_emit.inputs["Strength"].default_value = 1.8

    lw = rnt.nodes.new("ShaderNodeLayerWeight")
    lw.location = (-360, 0)
    lw.inputs["Blend"].default_value = 0.25
    pw = rnt.nodes.new("ShaderNodeMath")
    pw.operation = "POWER"
    pw.inputs[1].default_value = 5.0
    pw.location = (-120, 0)

    rnt.links.new(lw.outputs["Facing"], pw.inputs[0])
    rnt.links.new(pw.outputs["Value"], r_mix.inputs["Fac"])
    rnt.links.new(r_trans.outputs["BSDF"], r_mix.inputs[1])
    rnt.links.new(r_emit.outputs["Emission"], r_mix.inputs[2])
    rnt.links.new(r_mix.outputs["Shader"], r_out.inputs["Surface"])

    rim.data.materials.append(rim_mat)

    # 4. World Space Shader (Black Void + Ready Slot for Nano Banana Starfield)
    world = bpy.context.scene.world or bpy.data.worlds.new("Rextag_Space_World")
    bpy.context.scene.world = world
    world.use_nodes = True
    wnt = world.node_tree
    wnt.nodes.clear()

    w_out = wnt.nodes.new("ShaderNodeOutputWorld")
    w_out.location = (400, 0)
    w_bg = wnt.nodes.new("ShaderNodeBackground")
    w_bg.location = (140, 0)
    w_bg.inputs["Color"].default_value = (0.005, 0.008, 0.014, 1.0)
    w_bg.inputs["Strength"].default_value = 1.0

    if os.path.exists(NB_STARS_TEX):
        w_env = wnt.nodes.new("ShaderNodeTexEnvironment")
        w_env.image = bpy.data.images.load(NB_STARS_TEX, check_existing=True)
        w_env.location = (-180, 0)
        wnt.links.new(w_env.outputs["Color"], w_bg.inputs["Color"])

    wnt.links.new(w_bg.outputs["Background"], w_out.inputs["Surface"])

    # 5. Key Light matching Three.js DirectionalLight(0xFFF3DC, 1.15) at (5, 3, 4)
    bpy.ops.object.light_add(type="SUN", location=(5, -4, 3))
    sun = bpy.context.active_object
    sun.name = "Rextag_Sun"
    sun.data.energy = 2.5
    sun.data.color = (1.0, 0.953, 0.863)

    # 6. Camera framed on North America
    bpy.ops.object.camera_add(location=(0, -5.8, 1.4), rotation=(1.33, 0, 0))
    cam = bpy.context.active_object
    cam.name = "Rextag_Camera"
    bpy.context.scene.camera = cam

    print("Rextag Globe built in Blender successfully!")


if __name__ == "__main__":
    build_rextag_globe()
